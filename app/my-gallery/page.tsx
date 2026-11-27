import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { OrnamentSVG } from "@/components/brand";
import { MasonryGrid, type GalleryMediaItem } from "@/components/gallery/MasonryGrid";
import { ClientSignOutButton } from "@/components/gallery/ClientSignOutButton";
import { formatDate, slugify } from "@/lib/utils";
import { Calendar, MapPin, FolderOpen, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "My Wedding Gallery",
  description: "Private wedding photo and film collection.",
};

export const dynamic = "force-dynamic";

export default async function MyGalleryPage() {
  if (!isSupabaseConfigured()) {
    redirect("/client/login");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/client/login?redirect=/my-gallery");
  }

  // Query weddings assigned to this user via wedding_clients (enforced by RLS)
  const { data: assignments } = await supabase
    .from("wedding_clients")
    .select("wedding_id")
    .eq("client_id", user.id);

  const weddingIds = (assignments || []).map((a) => a.wedding_id);

  const { data: weddings } = weddingIds.length
    ? await supabase
        .from("weddings")
        .select("*")
        .in("id", weddingIds)
        .eq("private_gallery_enabled", true)
        .order("wedding_date", { ascending: false })
    : { data: [] };

  const activeWedding = weddings?.[0] || null;

  const { data: media } = activeWedding
    ? await supabase
        .from("media")
        .select("id,file_name,media_type,category,source,drive_file_id,drive_web_url,drive_thumbnail_url,storage_path")
        .eq("wedding_id", activeWedding.id)
        .in("visibility", ["PUBLIC", "PRIVATE"])
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true })
    : { data: [] };

  const categories = Array.from(
    new Set((media || []).map((m) => m.category || "All Highlights"))
  );

  const galleryItems: GalleryMediaItem[] = (media || []).map((m) => ({
    ...m,
    media_type: m.media_type,
    source: m.source,
  }));

  return (
    <>
      <section style={{ background: "var(--ivory-2)", padding: "56px 0 40px", borderBottom: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="eyebrow">Private Client Gallery</span>
              <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2rem, 1.8rem + 2.2vw, 3.2rem)", color: "var(--heading)", margin: "0 0 0.4rem" }}>
                {activeWedding ? activeWedding.couple_name : "Your Wedding Collection"}
              </h1>
              {activeWedding && (
                <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                  {activeWedding.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={14} style={{ color: "var(--saffron-deep)" }} /> {activeWedding.location}
                    </span>
                  )}
                  {activeWedding.wedding_date && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={14} style={{ color: "var(--saffron-deep)" }} /> {formatDate(activeWedding.wedding_date)}
                    </span>
                  )}
                </div>
              )}
            </div>
            <ClientSignOutButton />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-6">
          {!activeWedding ? (
            <div
              className="max-w-xl mx-auto rounded-2xl border p-10 text-center"
              style={{ background: "var(--ivory-2)", borderColor: "var(--line)" }}
            >
              <Lock size={28} className="mx-auto mb-3" style={{ color: "var(--magenta-deep)" }} />
              <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.6rem", color: "var(--heading)", marginBottom: "0.6rem" }}>
                No Private Gallery Assigned Yet
              </h2>
              <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.7 }}>
                Your account ({user.email}) is signed in, but no private wedding gallery has been linked to your profile yet.
              </p>
              <Link
                href="/contact"
                className="inline-block mt-4 px-6 py-2.5 rounded-full text-sm font-semibold text-white"
                style={{ background: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
              >
                Contact Studio
              </Link>
            </div>
          ) : (
            <>
              {/* Event category pills */}
              {categories.length > 0 && (
                <div className="mb-10">
                  <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.35rem", color: "var(--heading)", marginBottom: "0.75rem" }}>
                    Browse by Ceremony / Folder
                  </h2>
                  <div className="flex flex-wrap gap-2.5">
                    {categories.map((cat) => (
                      <Link
                        key={cat}
                        href={`/my-gallery/${slugify(cat)}?wedding=${activeWedding.id}`}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition hover:-translate-y-0.5"
                        style={{
                          background: "var(--ivory-2)",
                          borderColor: "var(--line)",
                          color: "var(--heading)",
                          fontFamily: "var(--ff-body)",
                        }}
                      >
                        <FolderOpen size={14} style={{ color: "var(--saffron-deep)" }} />
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <OrnamentSVG className="mb-8" />

              <MasonryGrid
                media={galleryItems}
                allowDownload={activeWedding.downloads_enabled}
                emptyMessage="Your wedding photos and films are being synced. Please check back soon."
              />
            </>
          )}
        </div>
      </section>
    </>
  );
}
