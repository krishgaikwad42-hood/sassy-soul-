import { NextRequest, NextResponse } from "next/server";
import { createClient, createAdminClient } from "@/lib/supabase/server";
import { syncDriveFolder } from "@/lib/google-drive/sync";
import { isDriveConfigured } from "@/lib/google-drive/client";
import { logAudit } from "@/lib/supabase/audit";

/**
 * POST /api/drive/sync
 * Body: { weddingId: string, folderId: string }
 *
 * Admin-only. Triggers a full Drive folder sync for a wedding.
 */
export async function POST(request: NextRequest) {
  // Auth check
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Admin check
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || !["ADMIN", "SUPER_ADMIN"].includes(profile.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (!isDriveConfigured()) {
    return NextResponse.json({
      error: "Google Drive credentials not configured. See docs/google-cloud-setup.md",
      pendingSetup: true,
    }, { status: 503 });
  }

  const body = await request.json().catch(() => ({}));
  const { weddingId, folderId } = body;

  if (!weddingId || !folderId) {
    return NextResponse.json({ error: "weddingId and folderId are required" }, { status: 400 });
  }

  // Verify wedding exists
  const adminClient = await createAdminClient();
  const { data: wedding } = await adminClient
    .from("weddings")
    .select("id, couple_name")
    .eq("id", weddingId)
    .single();

  if (!wedding) {
    return NextResponse.json({ error: "Wedding not found" }, { status: 404 });
  }

  try {
    const result = await syncDriveFolder(weddingId, folderId);

    await logAudit(user.id, "DRIVE_SYNC", "wedding", weddingId, {
      folderId,
      added: result.added,
      updated: result.updated,
      stale: result.stale,
      success: result.success,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("[Drive Sync]", err);
    return NextResponse.json(
      { error: "Sync failed", details: String(err) },
      { status: 500 }
    );
  }
}
