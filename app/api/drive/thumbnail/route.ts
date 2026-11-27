import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isDriveConfigured, getDriveClient } from "@/lib/google-drive/client";

/**
 * GET /api/drive/thumbnail?fileId=xxx&size=400
 *
 * Proxies Google Drive thumbnails server-side to:
 * 1. Avoid CORS issues
 * 2. Keep Drive URLs hidden from clients
 * 3. Add caching headers
 */
export async function GET(request: NextRequest) {
  // Verify user is authenticated
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDriveConfigured()) {
    return NextResponse.json(
      { error: "Google Drive not configured. See docs/google-cloud-setup.md" },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const fileId = searchParams.get("fileId");
  const size   = Math.min(parseInt(searchParams.get("size") || "400", 10), 1600);

  if (!fileId || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
    return NextResponse.json({ error: "Invalid fileId" }, { status: 400 });
  }

  try {
    const drive = getDriveClient();
    const res = await drive.files.get(
      { fileId, fields: "thumbnailLink,webContentLink" },
      { responseType: "json" }
    );

    const thumbnailUrl = res.data.thumbnailLink;
    if (!thumbnailUrl) {
      return NextResponse.json({ error: "No thumbnail available" }, { status: 404 });
    }

    // Replace size parameter in thumbnail URL
    const finalUrl = thumbnailUrl.replace(/=s\d+/, `=s${size}`);

    // Fetch and stream the thumbnail
    const imgRes = await fetch(finalUrl);
    if (!imgRes.ok) {
      return NextResponse.json({ error: "Failed to fetch thumbnail" }, { status: 502 });
    }

    const buffer = await imgRes.arrayBuffer();
    const contentType = imgRes.headers.get("content-type") || "image/jpeg";

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    console.error("[Drive Thumbnail]", err);
    return NextResponse.json({ error: "Failed to load thumbnail" }, { status: 500 });
  }
}
