import type { Metadata } from "next";
import Link from "next/link";
import { ArchFrame, OrnamentSVG } from "@/components/brand";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate, placeholder } from "@/lib/utils";
import { Calendar, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Wedding Stories",
  description: "Real Indian wedding stories documented by Sassy Soul Creation PhotoFilms.",
};

export const dynamic = "force-dynamic";

export default async function WeddingsPage() {
  let weddings: {
    id: string;
    slug: string;
    couple_name: string;
    wedding_date: string | null;
    location: string | null;
    venue: string | null;
    cover_image_url: string | null;
    description: string | null;
    featured: boolean;
  }[] = [];

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("weddings")
        .select("id,slug,couple_name,wedding_date,location,venue,cover_image_url,description,featured")
        .eq("status", "PUBLISHED")
        .order("wedding_date", { ascending: false });
      weddings = data || [];
    } catch {
      weddings = [];
    }
  }

  return (
    <>
      <section style={{ background: "var(--ivory-2)", padding: "80px 0 60px", borderBottom: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6 text-center">
          <span className="eyebrow">Real Celebrations</span>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.4rem, 2rem + 3vw, 4rem)", color: "var(--heading)" }}>
            Wedding Stories
          </h1>
          <OrnamentSVG className="mx-auto" />
          <p style={{ color: "var(--muted)", maxWidth: "540px", margin: "0 auto", fontFamily: "var(--ff-body)" }}>
            Every couple brings a distinct rhythm, tradition, and warmth. Explore our published wedding stories.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-6">
          {!weddings.length ? (
            <div
              className="max-w-xl mx-auto rounded-2xl border p-10 text-center"
              style={{ background: "var(--ivory-2)", borderColor: "var(--line)" }}
            >
              <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.6rem", color: "var(--heading)", marginBottom: "0.75rem" }}>
                Wedding Stories Coming Soon
              </h2>
              <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.7 }}>
                Published weddings from the Admin Dashboard will appear here. Looking for your private wedding gallery?
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href="/client/login"
                  className="px-6 py-3 rounded-full text-sm font-semibold text-white"
                  style={{ background: "var(--magenta-deep)", fontFamily: "var(--ff-body)" }}
                >
                  Client Gallery Login
                </Link>
                <Link
                  href="/enquire"
                  className="px-6 py-3 rounded-full text-sm font-semibold border-2"
                  style={{ borderColor: "var(--saffron-deep)", color: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {weddings.map((w) => (
                <Link key={w.id} href={`/weddings/${w.slug}`} className="group block">
                  <ArchFrame className="mb-4 transition-transform duration-500 group-hover:-translate-y-1">
                    <img
                      src={w.cover_image_url || placeholder(600, 750, w.couple_name)}
                      alt={w.couple_name}
                      className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </ArchFrame>
                  <div className="px-1">
                    <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.4rem", color: "var(--heading)", margin: "0 0 0.25rem" }}>
                      {w.couple_name}
                    </h2>
                    <div className="flex flex-wrap gap-3 text-xs" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                      {w.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} /> {w.location}
                        </span>
                      )}
                      {w.wedding_date && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} /> {formatDate(w.wedding_date, "MMM yyyy")}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
