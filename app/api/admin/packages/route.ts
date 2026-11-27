import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { slugify } from "@/lib/utils";
import { logAudit } from "@/lib/supabase/audit";

const packageSchema = z.object({
  name: z.string().min(2),
  slug: z.string().optional(),
  description: z.string().optional().nullable(),
  price_label: z.string().optional().nullable(),
  features: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export async function GET() {
  const { error, admin } = await requireAdminApi();
  if (error || !admin) return error!;

  const { data, error: dbError } = await admin
    .from("packages")
    .select("*")
    .order("sort_order", { ascending: true });

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  return NextResponse.json({ packages: data });
}

export async function POST(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const body = await req.json();
  const parsed = packageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const input = parsed.data;
  const { data, error: dbError } = await admin
    .from("packages")
    .insert({
      name: input.name,
      slug: input.slug?.trim() ? slugify(input.slug) : slugify(input.name),
      description: input.description || null,
      price_label: input.price_label || null,
      features: input.features,
      featured: input.featured,
      published: input.published,
      sort_order: input.sort_order,
    })
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  await logAudit(user.id, "CREATE_PACKAGE", "packages", data.id, { name: data.name });
  return NextResponse.json({ package: data }, { status: 201 });
}
