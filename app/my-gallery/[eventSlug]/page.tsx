import type { Metadata } from "next";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { MasonryGrid, type GalleryMediaItem } from "@/components/gallery/MasonryGrid";
import { ClientSignOutButton } from "@/components/gallery/ClientSignOutButton";
import { slugify } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Event Gallery",
};

export const dynamic = "force-dynamic";

export default async function MyGalleryEventPage({
  params,
  searchParams,
}: {
  params: Promise<{ eventSlug: string }>;
  searchParams: Promise<{ wedding?: string }>;
}) {
  if (!isSupabaseConfigured()) redirect("/client/login");

  const { eventSlug } = await params;
  const { wedding: weddingParam } = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/client/login?redirect=/my-gallery/${eventSlug}`);
  }

  // Strictly verify client assignment via wedding_clients
  const { data: assignments } = await supabase
    .from("wedding_clients")
    .select("wedding_id")
    .eq("client_id", user.id);

  const allowedIds = (assignments || []).map((a) => a.wedding_id);
  if (!allowedIds.length) notFound();

  const targetWeddingId =
    weddingParam && allowedIds.includes(weddingParam) ? weddingParam : allowedIds[0];

  const { data: wedding } = await supabase
    .from("weddings")
    .select("*")
    .eq("id", targetWeddingId)
    .eq("private_gallery_enabled", true)
    .single();

  if (!wedding) notFound();

  const { data: allMedia } = await supabase
    .from("media")
    .select("id,file_name,media_type,category,source,drive_file_id,drive_web_url,drive_thumbnail_url,storage_path")
    .eq("wedding_id", wedding.id)
    .in("visibility", ["PUBLIC", "PRIVATE"])
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  const filtered = (allMedia || []).filter(
    (m) => slugify(m.category || "All Highlights") === eventSlug
  );

  const displayCategory = filtered[0]?.category || eventSlug.replace(/-/g, " ");

  const galleryItems: GalleryMediaItem[] = filtered.map((m) => ({
    ...m,
    media_type: m.media_type,
    source: m.source,
  }));

  return (
    <>
      <section style={{ background: "var(--ivory-2)", padding: "48px 0 36px", borderBottom: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Link
                href="/my-gallery"
                className="inline-flex items-center gap-1.5 text-sm mb-3"
                style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}
              >
                <ArrowLeft size={15} /> Back to {wedding.couple_name}
              </Link>
              <h1
                className="capitalize"
                style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(1.9rem, 1.6rem + 2vw, 2.8rem)", color: "var(--heading)", margin: 0 }}
              >
                {displayCategory}
              </h1>
              <p className="m-0 mt-1 text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                {galleryItems.length} {galleryItems.length === 1 ? "item" : "items"}
              </p>
            </div>
            <ClientSignOutButton />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-6">
          <MasonryGrid
            media={galleryItems}
            allowDownload={wedding.downloads_enabled}
            emptyMessage="No media found in this event folder."
          />
        </div>
      </section>
    </>
  );
}
