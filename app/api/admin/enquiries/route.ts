import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { logAudit } from "@/lib/supabase/audit";

export async function GET() {
  const { error, admin } = await requireAdminApi();
  if (error || !admin) return error!;

  const { data, error: dbError } = await admin
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  return NextResponse.json({ enquiries: data });
}

export async function PATCH(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const { id, status, notes } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing enquiry id" }, { status: 400 });

  const { data, error: dbError } = await admin
    .from("enquiries")
    .update({ status, notes })
    .eq("id", id)
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "UPDATE_ENQUIRY", "enquiries", id, { status });
  return NextResponse.json({ enquiry: data });
}
