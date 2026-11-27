import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { formatDate, formatRelative } from "@/lib/utils";
import { Plus } from "lucide-react";

export const metadata: Metadata = { title: "Enquiries — Admin" };

export default async function AdminEnquiriesPage() {
  const supabase = await createClient();
  const { data: enquiries } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  const statusColor: Record<string, string> = {
    NEW: "badge-blue", CONTACTED: "badge-yellow", FOLLOW_UP: "badge-yellow",
    CONVERTED: "badge-green", CLOSED: "badge-gray",
  };

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .2rem" }}>
            Enquiries
          </h1>
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
            {enquiries?.length || 0} total · {enquiries?.filter(e => e.status === "NEW").length || 0} new
          </p>
        </div>
      </div>

      <div className="admin-card overflow-hidden p-0">
        {!enquiries?.length ? (
          <div className="p-12 text-center">
            <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>No enquiries yet. Share your enquiry form link!</p>
            <Link href="/enquire" target="_blank" className="mt-3 inline-block text-sm" style={{ color: "var(--magenta)", fontFamily: "var(--ff-body)" }}>
              View Enquiry Form →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ fontFamily: "var(--ff-body)", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--line)", background: "var(--ivory-2)" }}>
                  {["Name", "Contact", "Event Type", "Date", "Budget", "Status", "Received"].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {enquiries.map((e, i) => (
                  <tr key={e.id} style={{ borderBottom: i < enquiries.length - 1 ? "1px solid var(--line)" : "none" }}>
                    <td className="px-4 py-3">
                      <p className="m-0 font-semibold" style={{ color: "var(--heading)" }}>{e.name}</p>
                      <p className="m-0 text-xs" style={{ color: "var(--muted)" }}>{e.location || "—"}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="m-0 text-xs" style={{ color: "var(--muted)" }}>{e.phone}</p>
                      <p className="m-0 text-xs" style={{ color: "var(--muted)" }}>{e.email}</p>
                    </td>
                    <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{e.event_type || "—"}</td>
                    <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{formatDate(e.event_date)}</td>
                    <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{e.budget_range || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${statusColor[e.status] || "badge-gray"}`}>{e.status}</span>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--muted)" }}>{formatRelative(e.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
