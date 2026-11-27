import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { Plus, Eye } from "lucide-react";

export const metadata: Metadata = { title: "Portfolio — Admin" };

export default async function AdminPortfolioPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("portfolio_projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .2rem" }}>
            Portfolio Projects
          </h1>
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
            {projects?.length || 0} projects
          </p>
        </div>
        <Link
          href="/admin/portfolio/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white"
          style={{ background: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
        >
          <Plus size={16} /> Add Project
        </Link>
      </div>

      <div className="admin-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ fontFamily: "var(--ff-body)", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--line)", background: "var(--ivory-2)" }}>
                {["Title", "Couple", "Category", "Location", "Date", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(projects || []).map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid var(--line)" }}>
                  <td className="px-4 py-3 font-semibold" style={{ color: "var(--heading)" }}>
                    {p.title}
                    {p.featured && <span className="ml-2 badge badge-magenta text-xs">Featured</span>}
                  </td>
                  <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{p.couple_name || "—"}</td>
                  <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{p.category || "—"}</td>
                  <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{p.location || "—"}</td>
                  <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{formatDate(p.event_date)}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${p.published ? "badge-green" : "badge-gray"}`}>
                      {p.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/portfolio/${p.slug}`} target="_blank" className="p-1.5 inline-flex rounded-lg hover:bg-black/5">
                      <Eye size={15} style={{ color: "var(--muted)" }} />
                    </Link>
                  </td>
                </tr>
              ))}
              {!projects?.length && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center" style={{ color: "var(--muted)" }}>
                    No portfolio projects yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
