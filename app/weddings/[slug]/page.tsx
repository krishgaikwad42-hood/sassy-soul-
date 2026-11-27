import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OrnamentSVG } from "@/components/brand";
import { MasonryGrid, type GalleryMediaItem } from "@/components/gallery/MasonryGrid";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Calendar, MapPin, Lock } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isSupabaseConfigured()) return { title: "Wedding Story" };
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("weddings")
      .select("couple_name,description,location")
      .eq("slug", slug)
      .eq("status", "PUBLISHED")
      .single();
    if (!data) return { title: "Wedding Story" };
    return {
      title: data.couple_name,
      description: data.description || `${data.couple_name} wedding story${data.location ? ` in ${data.location}` : ""} by Sassy Soul Creation PhotoFilms.`,
    };
  } catch {
    return { title: "Wedding Story" };
  }
}

export default async function WeddingStoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSupabaseConfigured()) notFound();

  const supabase = await createClient();
  const { data: wedding } = await supabase
    .from("weddings")
    .select("*")
    .eq("slug", slug)
    .eq("status", "PUBLISHED")
    .single();

  if (!wedding) notFound();

  const { data: publicMedia } = await supabase
    .from("media")
    .select("id,file_name,media_type,category,source,drive_file_id,drive_web_url,drive_thumbnail_url,storage_path")
    .eq("wedding_id", wedding.id)
    .eq("visibility", "PUBLIC")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  const mediaItems: GalleryMediaItem[] = (publicMedia || []).map((m) => ({
    ...m,
    media_type: m.media_type,
    source: m.source,
  }));

  return (
    <>
      <section style={{ background: "var(--ivory-2)", padding: "64px 0 48px", borderBottom: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6">
          <Link
            href="/weddings"
            className="inline-flex items-center gap-2 text-sm mb-6"
            style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}
          >
            <ArrowLeft size={15} /> All Wedding Stories
          </Link>

          <div className="max-w-3xl">
            <span className="eyebrow">Wedding Story</span>
            <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.4rem, 2rem + 3vw, 4rem)", color: "var(--heading)" }}>
              {wedding.couple_name}
            </h1>
            <div className="flex flex-wrap gap-4 mt-3 text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
              {wedding.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} style={{ color: "var(--saffron-deep)" }} /> {wedding.location}
                  {wedding.venue ? ` · ${wedding.venue}` : ""}
                </span>
              )}
              {wedding.wedding_date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} style={{ color: "var(--saffron-deep)" }} /> {formatDate(wedding.wedding_date)}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-6">
          {(wedding.story || wedding.description) && (
            <div className="max-w-3xl mx-auto text-center mb-12">
              <OrnamentSVG className="mx-auto mb-4" />
              <p style={{ color: "var(--ink)", fontFamily: "var(--ff-body)", fontSize: "1.05rem", lineHeight: 1.8 }}>
                {wedding.story || wedding.description}
              </p>
            </div>
          )}

          <MasonryGrid
            media={mediaItems}
            emptyMessage="Public highlights for this wedding are being curated."
          />

          {wedding.private_gallery_enabled && (
            <div
              className="mt-14 rounded-2xl border p-8 text-center max-w-2xl mx-auto"
              style={{ background: "var(--ivory-2)", borderColor: "var(--line)" }}
            >
              <Lock size={24} className="mx-auto mb-3" style={{ color: "var(--magenta-deep)" }} />
              <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.5rem", color: "var(--heading)", marginBottom: "0.5rem" }}>
                Full Private Wedding Gallery
              </h2>
              <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", fontSize: "0.95rem" }}>
                Family and guests with client credentials can sign in to view the complete wedding collection.
              </p>
              <Link
                href="/client/login"
                className="inline-block mt-4 px-6 py-2.5 rounded-full text-sm font-semibold text-white"
                style={{ background: "var(--magenta-deep)", fontFamily: "var(--ff-body)" }}
              >
                Client Gallery Login
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
