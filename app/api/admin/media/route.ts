import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { logAudit } from "@/lib/supabase/audit";

export async function PATCH(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const { id, visibility, featured } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing media id" }, { status: 400 });

  const patch: { visibility?: "PUBLIC" | "PRIVATE" | "HIDDEN"; featured?: boolean } = {};
  if (visibility !== undefined) patch.visibility = visibility;
  if (featured !== undefined) patch.featured = featured;

  const { data, error: dbError } = await admin
    .from("media")
    .update(patch)
    .eq("id", id)
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "UPDATE_MEDIA", "media", id, patch);
  return NextResponse.json({ media: data });
}
