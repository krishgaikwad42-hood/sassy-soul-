import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { slugify } from "@/lib/utils";
import { logAudit } from "@/lib/supabase/audit";

const portfolioSchema = z.object({
  title: z.string().min(2),
  slug: z.string().optional(),
  couple_name: z.string().optional().nullable(),
  category: z.string().optional().nullable(),
  event_date: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  cover_image_url: z.string().optional().nullable(),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  sort_order: z.number().int().default(0),
});

export async function GET() {
  const { error, admin } = await requireAdminApi();
  if (error || !admin) return error!;

  const { data, error: dbError } = await admin
    .from("portfolio_projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  return NextResponse.json({ projects: data });
}

export async function POST(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const body = await req.json();
  const parsed = portfolioSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const input = parsed.data;
  const slug = input.slug?.trim() ? slugify(input.slug) : slugify(input.title);

  const { data, error: dbError } = await admin
    .from("portfolio_projects")
    .insert({
      title: input.title,
      slug,
      couple_name: input.couple_name || null,
      category: input.category || null,
      event_date: input.event_date || null,
      location: input.location || null,
      description: input.description || null,
      cover_image_url: input.cover_image_url || null,
      featured: input.featured,
      published: input.published,
      sort_order: input.sort_order,
    })
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });

  await logAudit(user.id, "CREATE_PORTFOLIO", "portfolio_projects", data.id, { title: data.title });
  return NextResponse.json({ project: data }, { status: 201 });
}
