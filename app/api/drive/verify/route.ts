import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { verifyFolderAccess, isDriveConfigured } from "@/lib/google-drive/client";

/**
 * POST /api/drive/verify
 * Body: { folderId: string }
 * Verifies that a Drive folder is accessible before saving it.
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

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
      configured: false,
      error: "Google Drive credentials not configured. See docs/google-cloud-setup.md",
    }, { status: 200 });
  }

  const body = await request.json().catch(() => ({}));
  const { folderId } = body;
  if (!folderId) return NextResponse.json({ error: "folderId required" }, { status: 400 });

  try {
    const folder = await verifyFolderAccess(folderId);
    return NextResponse.json({ success: true, folder });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 200 });
  }
}
