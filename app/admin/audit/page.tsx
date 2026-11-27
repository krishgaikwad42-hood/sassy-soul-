import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Audit Logs — Admin" };

export default async function AdminAuditPage() {
  const supabase = await createClient();
  const { data: logs } = await supabase
    .from("audit_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="max-w-6xl">
      <div className="mb-6">
        <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .25rem" }}>
          Audit Logs
        </h1>
        <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
          Latest {logs?.length || 0} administrative actions
        </p>
      </div>

      <div className="admin-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ fontFamily: "var(--ff-body)", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--line)", background: "var(--ivory-2)" }}>
                {["Timestamp", "Action", "Resource", "Resource ID", "Details"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(logs || []).map((log) => (
                <tr key={log.id} style={{ borderBottom: "1px solid var(--line)" }}>
                  <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: "var(--muted)" }}>
                    {formatDate(log.created_at, "d MMM yyyy HH:mm")}
                  </td>
                  <td className="px-4 py-3 font-semibold text-xs" style={{ color: "var(--heading)" }}>
                    {log.action}
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: "var(--muted)" }}>
                    {log.resource || "—"}
                  </td>
                  <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--muted)" }}>
                    {log.resource_id ? log.resource_id.slice(0, 8) + "…" : "—"}
                  </td>
                  <td className="px-4 py-3 text-xs font-mono max-w-xs truncate" style={{ color: "var(--muted)" }}>
                    {log.details ? JSON.stringify(log.details) : "—"}
                  </td>
                </tr>
              ))}
              {!logs?.length && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center" style={{ color: "var(--muted)" }}>
                    No audit events recorded yet.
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
