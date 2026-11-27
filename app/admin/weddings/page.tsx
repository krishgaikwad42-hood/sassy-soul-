import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { Plus, Eye, Settings, FolderSync } from "lucide-react";

export const metadata: Metadata = { title: "Weddings — Admin" };

export default async function AdminWeddingsPage() {
  const supabase = await createClient();
  const { data: weddings } = await supabase
    .from("weddings")
    .select("id,slug,couple_name,wedding_date,location,status,private_gallery_enabled,drive_folder_id,last_synced_at,featured")
    .order("created_at", { ascending: false });

  const statusColor: Record<string, string> = {
    PUBLISHED: "badge-green", DRAFT: "badge-gray", ARCHIVED: "badge-yellow",
  };

  return (
    <div className="max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .2rem" }}>
            Weddings
          </h1>
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
            {weddings?.length || 0} total
          </p>
        </div>
        <Link
          href="/admin/weddings/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white"
          style={{ background: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
        >
          <Plus size={16} /> Add Wedding
        </Link>
      </div>

      {/* Table */}
      {!weddings?.length ? (
        <div
          className="admin-card text-center py-16"
        >
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>No weddings yet.</p>
          <Link
            href="/admin/weddings/new"
            className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ background: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
          >
            <Plus size={16} /> Create First Wedding
          </Link>
        </div>
      ) : (
        <div className="admin-card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ fontFamily: "var(--ff-body)", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--line)", background: "var(--ivory-2)" }}>
                  {["Couple", "Date", "Location", "Status", "Gallery", "Drive", "Actions"].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weddings.map((w, i) => (
                  <tr
                    key={w.id}
                    style={{ borderBottom: i < weddings.length - 1 ? "1px solid var(--line)" : "none" }}
                  >
                    <td className="px-4 py-3">
                      <p className="m-0 font-semibold" style={{ color: "var(--heading)" }}>{w.couple_name}</p>
                      {w.featured && <span className="badge badge-magenta text-xs">Featured</span>}
                    </td>
                    <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{formatDate(w.wedding_date)}</td>
                    <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{w.location || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${statusColor[w.status] || "badge-gray"}`}>{w.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      {w.private_gallery_enabled
                        ? <span className="badge badge-green">Enabled</span>
                        : <span className="badge badge-gray">Off</span>
                      }
                    </td>
                    <td className="px-4 py-3">
                      {w.drive_folder_id
                        ? <span className="badge badge-blue">Connected</span>
                        : <span className="badge badge-gray">Not set</span>
                      }
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link href={`/weddings/${w.slug}`} target="_blank" title="View public page" className="p-1.5 rounded-lg hover:bg-ivory-2">
                          <Eye size={15} style={{ color: "var(--muted)" }} />
                        </Link>
                        <Link href={`/admin/weddings/${w.id}`} title="Edit" className="p-1.5 rounded-lg hover:bg-ivory-2">
                          <Settings size={15} style={{ color: "var(--muted)" }} />
                        </Link>
                        {w.drive_folder_id && (
                          <Link href={`/admin/weddings/${w.id}/drive`} title="Drive sync" className="p-1.5 rounded-lg hover:bg-ivory-2">
                            <FolderSync size={15} style={{ color: "var(--saffron-deep)" }} />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
