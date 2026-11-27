import type { Metadata } from "next";
import Link from "next/link";
import { OrnamentSVG } from "@/components/brand";
import { PortfolioFilterGrid, type PortfolioProjectCard } from "@/components/gallery/PortfolioFilterGrid";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore curated wedding photography, pre-wedding shoots, and cinematic films by Sassy Soul Creation PhotoFilms.",
};

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  let projects: PortfolioProjectCard[] = [];

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("portfolio_projects")
        .select("id,slug,title,couple_name,category,event_date,location,description,cover_image_url,featured")
        .eq("published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      projects = data || [];
    } catch {
      projects = [];
    }
  }

  return (
    <>
      <section style={{ background: "var(--ivory-2)", padding: "80px 0 60px", borderBottom: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6 text-center">
          <span className="eyebrow">Selected Works</span>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.4rem, 2rem + 3vw, 4rem)", color: "var(--heading)" }}>
            Our Portfolio
          </h1>
          <OrnamentSVG className="mx-auto" />
          <p style={{ color: "var(--muted)", maxWidth: "540px", margin: "0 auto", fontFamily: "var(--ff-body)" }}>
            Timeless frames from weddings, pre-weddings, haldi mornings, and intimate celebrations across India.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-6">
          {!projects.length ? (
            <div
              className="max-w-xl mx-auto rounded-2xl border p-10 text-center"
              style={{ background: "var(--ivory-2)", borderColor: "var(--line)" }}
            >
              <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.6rem", color: "var(--heading)", marginBottom: "0.75rem" }}>
                Portfolio Stories Coming Soon
              </h2>
              <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.7 }}>
                Published portfolio projects added from the Admin Dashboard will appear here automatically.
              </p>
              <Link
                href="/enquire"
                className="inline-block mt-4 px-6 py-3 rounded-full text-sm font-semibold text-white"
                style={{ background: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
              >
                Request Full Portfolio Deck
              </Link>
            </div>
          ) : (
            <PortfolioFilterGrid projects={projects} />
          )}
        </div>
      </section>
    </>
  );
}
