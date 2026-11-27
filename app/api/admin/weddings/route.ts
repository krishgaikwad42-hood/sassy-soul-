import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { extractDriveFolderId, slugify } from "@/lib/utils";
import { logAudit } from "@/lib/supabase/audit";

const weddingSchema = z.object({
  couple_name: z.string().min(2),
  slug: z.string().optional(),
  bride_name: z.string().optional().nullable(),
  groom_name: z.string().optional().nullable(),
  wedding_date: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  venue: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  story: z.string().optional().nullable(),
  cover_image_url: z.string().optional().nullable(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  drive_folder_id: z.string().optional().nullable(),
  private_gallery_enabled: z.boolean().default(false),
  downloads_enabled: z.boolean().default(false),
  featured: z.boolean().default(false),
});

export async function GET() {
  const { error, admin } = await requireAdminApi();
  if (error || !admin) return error!;

  const { data, error: dbError } = await admin
    .from("weddings")
    .select("*")
    .order("created_at", { ascending: false });

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  return NextResponse.json({ weddings: data });
}

export async function POST(req: NextRequest) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;

  const body = await req.json();
  const parsed = weddingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const input = parsed.data;
  const slug = input.slug?.trim() ? slugify(input.slug) : slugify(input.couple_name);
  const driveFolderId = input.drive_folder_id?.trim()
    ? extractDriveFolderId(input.drive_folder_id.trim()) || input.drive_folder_id.trim()
    : null;

  const { data, error: dbError } = await admin
    .from("weddings")
    .insert({
      couple_name: input.couple_name,
      slug,
      bride_name: input.bride_name || null,
      groom_name: input.groom_name || null,
      wedding_date: input.wedding_date || null,
      location: input.location || null,
      venue: input.venue || null,
      description: input.description || null,
      story: input.story || null,
      cover_image_url: input.cover_image_url || null,
      status: input.status,
      drive_folder_id: driveFolderId,
      private_gallery_enabled: input.private_gallery_enabled,
      downloads_enabled: input.downloads_enabled,
      featured: input.featured,
    })
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });

  await logAudit(user.id, "CREATE_WEDDING", "weddings", data.id, { couple_name: data.couple_name });
  return NextResponse.json({ wedding: data }, { status: 201 });
}
