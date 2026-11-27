/**
 * Google Drive Sync Logic — Server-side only
 * Syncs Drive folder contents to Supabase media table.
 */

import { createAdminClient } from "@/lib/supabase/server";
import {
  scanFolderRecursive,
  flattenDriveFolder,
  verifyFolderAccess,
  type DriveFileMetadata,
  DriveNotConfiguredError,
} from "./client";

export interface SyncResult {
  success: boolean;
  added: number;
  updated: number;
  stale: number;
  errors: string[];
  totalScanned: number;
  folderName: string;
  syncedAt: string;
}

export interface SyncProgress {
  stage: "connecting" | "scanning" | "comparing" | "updating" | "done" | "error";
  message: string;
  progress?: number;
}

/**
 * Sync a Google Drive folder to the media table for a specific wedding.
 */
export async function syncDriveFolder(
  weddingId: string,
  driveFolderId: string,
  onProgress?: (p: SyncProgress) => void
): Promise<SyncResult> {
  const errors: string[] = [];
  let added = 0;
  let updated = 0;
  let stale = 0;

  const emit = (p: SyncProgress) => onProgress?.(p);

  try {
    emit({ stage: "connecting", message: "Connecting to Google Drive..." });

    // Verify folder access
    const folderInfo = await verifyFolderAccess(driveFolderId);

    emit({ stage: "scanning", message: `Reading folder: ${folderInfo.name}...` });

    // Scan entire folder tree
    const tree = await scanFolderRecursive(driveFolderId, folderInfo.name);
    const allFiles = flattenDriveFolder(tree);

    emit({
      stage: "comparing",
      message: `Found ${allFiles.length} media files. Comparing with database...`,
      progress: 50,
    });

    // Get existing records for this wedding
    const supabase = await createAdminClient();
    const { data: existing } = await supabase
      .from("media")
      .select("id,drive_file_id,drive_modified_at,sync_status")
      .eq("wedding_id", weddingId)
      .eq("source", "GOOGLE_DRIVE");

    const existingMap = new Map(
      (existing || []).map(e => [e.drive_file_id, e])
    );

    const scannedIds = new Set(allFiles.map(f => f.driveFileId));

    emit({ stage: "updating", message: "Updating database...", progress: 70 });

    // Process files in batches of 50
    const BATCH_SIZE = 50;
    for (let i = 0; i < allFiles.length; i += BATCH_SIZE) {
      const batch = allFiles.slice(i, i + BATCH_SIZE);

      for (const file of batch) {
        try {
          const existing = existingMap.get(file.driveFileId);

          if (!existing) {
            // New file — insert
            const { error } = await supabase.from("media").insert({
              wedding_id: weddingId,
              drive_file_id: file.driveFileId,
              drive_folder_id: file.driveFolderId,
              parent_folder_id: file.parentFolderId,
              source: "GOOGLE_DRIVE",
              file_name: file.fileName,
              mime_type: file.mimeType,
              media_type: file.mediaType,
              drive_web_url: file.driveWebUrl,
              drive_thumbnail_url: file.driveThumbnailUrl,
              folder_path: file.folderPath,
              category: file.category,
              file_size: file.fileSize,
              drive_created_at: file.driveCreatedAt,
              drive_modified_at: file.driveModifiedAt,
              visibility: "PRIVATE",
              sync_status: "SYNCED",
            });

            if (error) {
              errors.push(`Insert error for ${file.fileName}: ${error.message}`);
            } else {
              added++;
            }
          } else if (existing.drive_modified_at !== file.driveModifiedAt) {
            // Modified — update
            const { error } = await supabase
              .from("media")
              .update({
                drive_thumbnail_url: file.driveThumbnailUrl,
                drive_modified_at: file.driveModifiedAt,
                file_size: file.fileSize,
                sync_status: "SYNCED",
              })
              .eq("id", existing.id);

            if (error) {
              errors.push(`Update error for ${file.fileName}: ${error.message}`);
            } else {
              updated++;
            }
          }
        } catch (err) {
          errors.push(`Error processing ${file.fileName}: ${String(err)}`);
        }
      }
    }

    // Mark deleted files as STALE (don't delete — admin can review)
    const deletedIds = [...existingMap.values()]
      .filter(e => e.drive_file_id && !scannedIds.has(e.drive_file_id))
      .map(e => e.id);

    if (deletedIds.length > 0) {
      await supabase
        .from("media")
        .update({ sync_status: "STALE" })
        .in("id", deletedIds);
      stale = deletedIds.length;
    }

    // Update wedding's last_synced_at and folder name
    await supabase
      .from("weddings")
      .update({
        last_synced_at: new Date().toISOString(),
        drive_folder_name: folderInfo.name,
      })
      .eq("id", weddingId);

    emit({ stage: "done", message: "Sync complete!", progress: 100 });

    return {
      success: true,
      added,
      updated,
      stale,
      errors,
      totalScanned: allFiles.length,
      folderName: folderInfo.name,
      syncedAt: new Date().toISOString(),
    };
  } catch (err) {
    const message = err instanceof DriveNotConfiguredError
      ? "Google Drive credentials not configured. See docs/google-cloud-setup.md"
      : String(err);

    emit({ stage: "error", message });

    return {
      success: false,
      added, updated, stale, errors: [...errors, message],
      totalScanned: 0,
      folderName: "",
      syncedAt: new Date().toISOString(),
    };
  }
}
