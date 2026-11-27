import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { logAudit } from "@/lib/supabase/audit";

export async function GET() {
  const { error, admin } = await requireAdminApi();
  if (error || !admin) return error!;

  const [{ data: clients }, { data: assignments }] = await Promise.all([
    admin.from("profiles").select("*").eq("role", "CLIENT").order("created_at", { ascending: false }),
    admin.from("wedding_clients").select("id,wedding_id,client_id"),
  ]);

  return NextResponse.json({ clients: clients || [], assignments: assignments || [] });
}

export async function POST(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const { wedding_id, client_id } = await req.json();
  if (!wedding_id || !client_id) {
    return NextResponse.json({ error: "wedding_id and client_id are required" }, { status: 400 });
  }

  const { data, error: dbError } = await admin
    .from("wedding_clients")
    .upsert({ wedding_id, client_id }, { onConflict: "wedding_id,client_id" })
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "ASSIGN_CLIENT_WEDDING", "wedding_clients", data.id, { wedding_id, client_id });
  return NextResponse.json({ assignment: data }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const { wedding_id, client_id } = await req.json();
  if (!wedding_id || !client_id) {
    return NextResponse.json({ error: "wedding_id and client_id are required" }, { status: 400 });
  }

  const { error: dbError } = await admin
    .from("wedding_clients")
    .delete()
    .eq("wedding_id", wedding_id)
    .eq("client_id", client_id);

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "UNASSIGN_CLIENT_WEDDING", "wedding_clients", undefined, { wedding_id, client_id });
  return NextResponse.json({ success: true });
}
