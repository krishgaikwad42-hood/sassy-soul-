import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { logAudit } from "@/lib/supabase/audit";

const bookingSchema = z.object({
  wedding_id: z.string().uuid().optional().nullable(),
  package_id: z.string().uuid().optional().nullable(),
  event_date: z.string().optional().nullable(),
  total_amount: z.number().optional().nullable(),
  advance_paid: z.number().default(0),
  status: z.enum(["ENQUIRY", "DISCUSSION", "CONFIRMED", "ADVANCE_PAID", "COMPLETED", "CANCELLED"]).default("CONFIRMED"),
  notes: z.string().optional().nullable(),
});

export async function GET() {
  const { error, admin } = await requireAdminApi();
  if (error || !admin) return error!;

  const { data, error: dbError } = await admin
    .from("bookings")
    .select("*")
    .order("event_date", { ascending: true });

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  return NextResponse.json({ bookings: data });
}

export async function POST(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const body = await req.json();
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const { data, error: dbError } = await admin
    .from("bookings")
    .insert(parsed.data)
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "CREATE_BOOKING", "bookings", data.id);
  return NextResponse.json({ booking: data }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const { id, ...updates } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing booking id" }, { status: 400 });

  const { data, error: dbError } = await admin
    .from("bookings")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "UPDATE_BOOKING", "bookings", id, updates);
  return NextResponse.json({ booking: data });
}
