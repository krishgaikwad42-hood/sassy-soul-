"use client";

import { useState } from "react";
import Link from "next/link";
import { ArchFrame } from "@/components/brand";
import { formatDate, placeholder } from "@/lib/utils";
import { MapPin, Calendar } from "lucide-react";

export interface PortfolioProjectCard {
  id: string;
  slug: string;
  title: string;
  couple_name: string | null;
  category: string | null;
  event_date: string | null;
  location: string | null;
  description: string | null;
  cover_image_url: string | null;
  featured: boolean;
}

export function PortfolioFilterGrid({ projects }: { projects: PortfolioProjectCard[] }) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean) as string[]))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {categories.length > 1 && (
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={{
                  background: active ? "var(--saffron-deep)" : "var(--ivory-2)",
                  color: active ? "#fff" : "var(--heading)",
                  border: `1px solid ${active ? "var(--saffron-deep)" : "var(--line)"}`,
                  fontFamily: "var(--ff-body)",
                  cursor: "pointer",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {!filtered.length ? (
        <div
          className="rounded-2xl border p-12 text-center"
          style={{ background: "var(--ivory-2)", borderColor: "var(--line)" }}
        >
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0 }}>
            No portfolio projects found in this category yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group block text-decoration-none"
            >
              <ArchFrame className="mb-4 transition-transform duration-500 group-hover:-translate-y-1">
                <img
                  src={project.cover_image_url || placeholder(600, 750, project.couple_name || project.title)}
                  alt={project.title}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </ArchFrame>
              <div className="px-1">
                {project.category && (
                  <span
                    className="inline-block text-[11px] uppercase tracking-widest font-semibold mb-1"
                    style={{ color: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
                  >
                    {project.category}
                  </span>
                )}
                <h2
                  className="m-0 text-xl transition-colors"
                  style={{ fontFamily: "var(--ff-display)", color: "var(--heading)" }}
                >
                  {project.couple_name || project.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-xs" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                  {project.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} /> {project.location}
                    </span>
                  )}
                  {project.event_date && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} /> {formatDate(project.event_date, "MMM yyyy")}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
