import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { extractDriveFolderId, slugify } from "@/lib/utils";
import { logAudit } from "@/lib/supabase/audit";

const updateSchema = z.object({
  couple_name: z.string().min(2).optional(),
  slug: z.string().optional(),
  bride_name: z.string().optional().nullable(),
  groom_name: z.string().optional().nullable(),
  wedding_date: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  venue: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  story: z.string().optional().nullable(),
  cover_image_url: z.string().optional().nullable(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
  drive_folder_id: z.string().optional().nullable(),
  private_gallery_enabled: z.boolean().optional(),
  downloads_enabled: z.boolean().optional(),
  featured: z.boolean().optional(),
});

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, admin } = await requireAdminApi();
  if (error || !admin) return error!;
  const { id } = await params;

  const { data, error: dbError } = await admin.from("weddings").select("*").eq("id", id).single();
  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 404 });
  return NextResponse.json({ wedding: data });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;
  const { id } = await params;

  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const patch = { ...parsed.data };
  if (patch.slug) patch.slug = slugify(patch.slug);
  if (patch.drive_folder_id !== undefined) {
    patch.drive_folder_id = patch.drive_folder_id?.trim()
      ? extractDriveFolderId(patch.drive_folder_id.trim()) || patch.drive_folder_id.trim()
      : null;
  }

  const { data, error: dbError } = await admin
    .from("weddings")
    .update(patch)
    .eq("id", id)
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });

  await logAudit(user.id, "UPDATE_WEDDING", "weddings", id, patch);
  return NextResponse.json({ wedding: data });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error, user, admin } = await requireAdminApi();
  if (error || !admin || !user) return error!;
  const { id } = await params;

  const { error: dbError } = await admin.from("weddings").delete().eq("id", id);
  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });

  await logAudit(user.id, "DELETE_WEDDING", "weddings", id);
  return NextResponse.json({ success: true });
}
