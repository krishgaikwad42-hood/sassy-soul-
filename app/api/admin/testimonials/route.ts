import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { logAudit } from "@/lib/supabase/audit";

const testimonialSchema = z.object({
  couple_name: z.string().min(2),
  client_name: z.string().optional().nullable(),
  review: z.string().min(5),
  rating: z.number().int().min(1).max(5).default(5),
  wedding_date: z.string().optional().nullable(),
  published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export async function GET() {
  const { error, admin } = await requireAdminApi();
  if (error || !admin) return error!;

  const { data, error: dbError } = await admin
    .from("testimonials")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  return NextResponse.json({ testimonials: data });
}

export async function POST(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const body = await req.json();
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const input = parsed.data;
  const { data, error: dbError } = await admin
    .from("testimonials")
    .insert({
      couple_name: input.couple_name,
      client_name: input.client_name || null,
      review: input.review,
      rating: input.rating,
      wedding_date: input.wedding_date || null,
      published: input.published,
      sort_order: input.sort_order,
    })
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "CREATE_TESTIMONIAL", "testimonials", data.id, { couple_name: data.couple_name });
  return NextResponse.json({ testimonial: data }, { status: 201 });
}
