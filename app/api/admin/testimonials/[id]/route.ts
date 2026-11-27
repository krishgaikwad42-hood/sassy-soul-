import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { logAudit } from "@/lib/supabase/audit";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;
  const { id } = await params;

  const body = await req.json();
  const { data, error: dbError } = await admin
    .from("testimonials")
    .update(body)
    .eq("id", id)
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "UPDATE_TESTIMONIAL", "testimonials", id);
  return NextResponse.json({ testimonial: data });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;
  const { id } = await params;

  const { error: dbError } = await admin.from("testimonials").delete().eq("id", id);
  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "DELETE_TESTIMONIAL", "testimonials", id);
  return NextResponse.json({ success: true });
}
