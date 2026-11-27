import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { logAudit } from "@/lib/supabase/audit";
import type { Json } from "@/types/database";

export async function GET() {
  const { error, admin } = await requireAdminApi();
  if (error || !admin) return error!;

  const { data, error: dbError } = await admin.from("site_settings").select("*");
  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });

  const settings: Record<string, Json | null> = {};
  for (const row of data || []) {
    settings[row.key] = row.value;
  }
  return NextResponse.json({ settings });
}

export async function PATCH(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const body = (await req.json()) as Record<string, Json>;
  const entries = Object.entries(body).map(([key, value]) => ({ key, value }));

  if (!entries.length) {
    return NextResponse.json({ error: "No settings provided" }, { status: 400 });
  }

  const { error: dbError } = await admin
    .from("site_settings")
    .upsert(entries, { onConflict: "key" });

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "UPDATE_SETTINGS", "site_settings", undefined, { keys: Object.keys(body) });
  return NextResponse.json({ success: true });
}
