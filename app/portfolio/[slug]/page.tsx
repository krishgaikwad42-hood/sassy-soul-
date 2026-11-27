import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OrnamentSVG } from "@/components/brand";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate, placeholder } from "@/lib/utils";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isSupabaseConfigured()) return { title: "Portfolio Project" };
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("portfolio_projects")
      .select("title,couple_name,description")
      .eq("slug", slug)
      .eq("published", true)
      .single();
    if (!data) return { title: "Portfolio Project" };
    return {
      title: data.couple_name ? `${data.couple_name} — ${data.title}` : data.title,
      description: data.description || "Wedding photography portfolio by Sassy Soul Creation PhotoFilms.",
    };
  } catch {
    return { title: "Portfolio Project" };
  }
}

export default async function PortfolioDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSupabaseConfigured()) notFound();

  const supabase = await createClient();
  const { data: project } = await supabase
    .from("portfolio_projects")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!project) notFound();

  return (
    <>
      <section style={{ background: "var(--ivory-2)", padding: "64px 0 48px", borderBottom: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm mb-6"
            style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}
          >
            <ArrowLeft size={15} /> Back to Portfolio
          </Link>
          <div className="max-w-3xl">
            {project.category && <span className="eyebrow">{project.category}</span>}
            <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.2rem, 2rem + 2.5vw, 3.6rem)", color: "var(--heading)" }}>
              {project.couple_name || project.title}
            </h1>
            {project.couple_name && project.title !== project.couple_name && (
              <p className="text-lg m-0 mt-1" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                {project.title}
              </p>
            )}
            <div className="flex flex-wrap gap-4 mt-4 text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
              {project.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} style={{ color: "var(--saffron-deep)" }} /> {project.location}
                </span>
              )}
              {project.event_date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} style={{ color: "var(--saffron-deep)" }} /> {formatDate(project.event_date)}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border mb-10" style={{ borderColor: "var(--line)" }}>
            <img
              src={project.cover_image_url || placeholder(1200, 750, project.couple_name || project.title)}
              alt={project.title}
              className="w-full max-h-[620px] object-cover"
            />
          </div>

          {project.description && (
            <div className="max-w-3xl mx-auto text-center mb-12">
              <OrnamentSVG className="mx-auto mb-4" />
              <p style={{ color: "var(--ink)", fontFamily: "var(--ff-body)", fontSize: "1.05rem", lineHeight: 1.8 }}>
                {project.description}
              </p>
            </div>
          )}

          <div className="text-center pt-6 border-t" style={{ borderColor: "var(--line)" }}>
            <Link
              href="/enquire"
              className="inline-block px-7 py-3.5 rounded-full text-sm font-semibold text-white"
              style={{ background: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
            >
              Enquire About Your Wedding
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
