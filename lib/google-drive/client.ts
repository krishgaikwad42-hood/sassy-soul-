/**
 * Google Drive API — Server-side only
 * Uses Service Account credentials from environment variables.
 * NEVER import this file in client components.
 *
 * Status: PENDING_SETUP — add credentials to .env.local to activate
 */

import { google } from "googleapis";

// ─── Supported file types ─────────────────────────────────────────────────
export const SUPPORTED_IMAGE_TYPES = new Set([
  "image/jpeg", "image/jpg", "image/png", "image/webp", "image/heic", "image/heif",
]);
export const SUPPORTED_VIDEO_TYPES = new Set([
  "video/mp4", "video/quicktime", "video/webm", "video/x-msvideo",
]);

export function getMediaType(mimeType: string): "IMAGE" | "VIDEO" | "OTHER" {
  if (SUPPORTED_IMAGE_TYPES.has(mimeType)) return "IMAGE";
  if (SUPPORTED_VIDEO_TYPES.has(mimeType)) return "VIDEO";
  return "OTHER";
}

// ─── Credential validation ────────────────────────────────────────────────
export function isDriveConfigured(): boolean {
  return !!(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY &&
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL !== "PENDING_SETUP" &&
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY !== "PENDING_SETUP"
  );
}

// ─── Auth client ──────────────────────────────────────────────────────────
function getAuthClient() {
  if (!isDriveConfigured()) {
    throw new DriveNotConfiguredError();
  }

  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY!
    .replace(/\\n/g, "\n"); // Handle Vercel env var newline escaping

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: privateKey,
    },
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });

  return auth;
}

export function getDriveClient() {
  const auth = getAuthClient();
  return google.drive({ version: "v3", auth });
}

// ─── Custom errors ────────────────────────────────────────────────────────
export class DriveNotConfiguredError extends Error {
  constructor() {
    super("Google Drive credentials not configured. See docs/google-cloud-setup.md");
    this.name = "DriveNotConfiguredError";
  }
}

export class DriveFolderNotFoundError extends Error {
  constructor(folderId: string) {
    super(`Drive folder not found or not accessible: ${folderId}`);
    this.name = "DriveFolderNotFoundError";
  }
}

export class DrivePermissionError extends Error {
  constructor() {
    super("Drive permission denied. Ensure the service account has been shared on this folder.");
    this.name = "DrivePermissionError";
  }
}

// ─── Types ───────────────────────────────────────────────────────────────
export interface DriveFileMetadata {
  driveFileId: string;
  driveFolderId: string;
  parentFolderId: string | null;
  fileName: string;
  mimeType: string;
  mediaType: "IMAGE" | "VIDEO" | "OTHER";
  driveWebUrl: string;
  driveThumbnailUrl: string | null;
  folderPath: string;
  category: string;
  fileSize: number | null;
  driveCreatedAt: string | null;
  driveModifiedAt: string | null;
}

export interface FolderInfo {
  id: string;
  name: string;
  path: string;
  parentId: string | null;
}

export interface DriveFolder {
  folder: FolderInfo;
  files: DriveFileMetadata[];
  subfolders: DriveFolder[];
}

// ─── Core Drive functions ─────────────────────────────────────────────────

/**
 * Verify a folder is accessible by the service account.
 */
export async function verifyFolderAccess(folderId: string): Promise<FolderInfo> {
  const drive = getDriveClient();

  try {
    const res = await drive.files.get({
      fileId: folderId,
      fields: "id,name,parents",
    });

    if (!res.data.id) throw new DriveFolderNotFoundError(folderId);

    return {
      id: res.data.id,
      name: res.data.name || "Unknown",
      path: res.data.name || "Unknown",
      parentId: res.data.parents?.[0] || null,
    };
  } catch (err: unknown) {
    if (err instanceof DriveNotConfiguredError) throw err;
    if (err instanceof DriveFolderNotFoundError) throw err;
    const e = err as { code?: number; message?: string };
    if (e?.code === 403) throw new DrivePermissionError();
    if (e?.code === 404) throw new DriveFolderNotFoundError(folderId);
    throw new Error(`Drive API error: ${e?.message || "Unknown error"}`);
  }
}

/**
 * List all files in a folder (non-recursive).
 */
export async function listFolderFiles(
  folderId: string,
  folderPath: string
): Promise<DriveFileMetadata[]> {
  const drive = getDriveClient();
  const files: DriveFileMetadata[] = [];
  let pageToken: string | undefined;

  do {
    const res = await drive.files.list({
      q: `'${folderId}' in parents AND trashed = false AND mimeType != 'application/vnd.google-apps.folder'`,
      fields: "nextPageToken,files(id,name,mimeType,size,createdTime,modifiedTime,webViewLink,thumbnailLink,parents)",
      pageSize: 1000,
      pageToken,
      orderBy: "name",
    });

    const items = res.data.files || [];
    for (const file of items) {
      if (!file.id || !file.name || !file.mimeType) continue;

      const mimeType = file.mimeType;
      const mediaType = getMediaType(mimeType);

      // Skip unsupported types silently
      if (mediaType === "OTHER") continue;

      const pathParts = folderPath.split("/");
      const category = pathParts[pathParts.length - 1] || "General";

      files.push({
        driveFileId: file.id,
        driveFolderId: folderId,
        parentFolderId: file.parents?.[0] || null,
        fileName: file.name,
        mimeType,
        mediaType,
        driveWebUrl: file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`,
        driveThumbnailUrl: file.thumbnailLink || null,
        folderPath,
        category,
        fileSize: file.size ? parseInt(file.size, 10) : null,
        driveCreatedAt: file.createdTime || null,
        driveModifiedAt: file.modifiedTime || null,
      });
    }

    pageToken = res.data.nextPageToken || undefined;
  } while (pageToken);

  return files;
}

/**
 * List all subfolders in a folder.
 */
export async function listSubfolders(folderId: string): Promise<FolderInfo[]> {
  const drive = getDriveClient();
  const folders: FolderInfo[] = [];
  let pageToken: string | undefined;

  do {
    const res = await drive.files.list({
      q: `'${folderId}' in parents AND trashed = false AND mimeType = 'application/vnd.google-apps.folder'`,
      fields: "nextPageToken,files(id,name,parents)",
      pageSize: 100,
      pageToken,
      orderBy: "name",
    });

    const items = res.data.files || [];
    for (const f of items) {
      if (!f.id || !f.name) continue;
      folders.push({ id: f.id, name: f.name, path: f.name, parentId: folderId });
    }

    pageToken = res.data.nextPageToken || undefined;
  } while (pageToken);

  return folders;
}

/**
 * Recursively scan a Drive folder and return all media with folder structure.
 * Max depth: 3 levels (root → event → sub-event).
 */
export async function scanFolderRecursive(
  folderId: string,
  folderPath: string,
  depth = 0
): Promise<DriveFolder> {
  const MAX_DEPTH = 3;

  const folder: FolderInfo = { id: folderId, name: folderPath.split("/").pop() || "", path: folderPath, parentId: null };

  // Get files at this level
  const files = await listFolderFiles(folderId, folderPath);

  // Get subfolders
  const subfolderInfos = depth < MAX_DEPTH ? await listSubfolders(folderId) : [];

  // Recurse into subfolders
  const subfolders: DriveFolder[] = await Promise.all(
    subfolderInfos.map(sf =>
      scanFolderRecursive(sf.id, `${folderPath}/${sf.name}`, depth + 1)
    )
  );

  return { folder, files, subfolders };
}

/**
 * Flatten a DriveFolder tree into a list of all files.
 */
export function flattenDriveFolder(tree: DriveFolder): DriveFileMetadata[] {
  const files: DriveFileMetadata[] = [...tree.files];
  for (const sub of tree.subfolders) {
    files.push(...flattenDriveFolder(sub));
  }
  return files;
}

/**
 * Get a thumbnail URL that can be proxied through our API.
 * Replaces direct Google URLs with our proxy endpoint to avoid CORS.
 */
export function getProxiedThumbnailUrl(driveFileId: string, size = 400): string {
  return `/api/drive/thumbnail?fileId=${driveFileId}&size=${size}`;
}
