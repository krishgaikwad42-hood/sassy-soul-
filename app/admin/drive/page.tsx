import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isDriveConfigured } from "@/lib/google-drive/client";
import { formatDate } from "@/lib/utils";
import { FolderSync, CheckCircle, AlertCircle } from "lucide-react";

export const metadata: Metadata = { title: "Google Drive — Admin" };

export default async function AdminDriveOverviewPage() {
  const supabase = await createClient();
  const driveReady = isDriveConfigured();

  const { data: weddings } = await supabase
    .from("weddings")
    .select("id,couple_name,drive_folder_id,drive_folder_name,last_synced_at,status")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .25rem" }}>
          Google Drive Sync Overview
        </h1>
        <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
          Manage server-side Google Drive folder connections for each wedding.
        </p>
      </div>

      <div
        className="admin-card flex items-start gap-3"
        style={{ background: driveReady ? "#f0fdf4" : "#fff7ed", borderColor: driveReady ? "#86efac" : "#fed7aa" }}
      >
        {driveReady ? (
          <CheckCircle size={20} style={{ color: "#15803d", flexShrink: 0, marginTop: 2 }} />
        ) : (
          <AlertCircle size={20} style={{ color: "#ea580c", flexShrink: 0, marginTop: 2 }} />
        )}
        <div style={{ fontFamily: "var(--ff-body)" }}>
          <p className="m-0 font-semibold text-sm" style={{ color: driveReady ? "#14532d" : "#7c2d12" }}>
            {driveReady ? "Google Drive Service Account Configured" : "Google Drive Credentials Pending Setup (PENDING_SETUP)"}
          </p>
          <p className="m-0 mt-1 text-xs" style={{ color: driveReady ? "#166534" : "#9a3412" }}>
            {driveReady
              ? "Server-side Drive API v3 client is ready to scan folders and sync media metadata."
              : "Set GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, and GOOGLE_DRIVE_ROOT_FOLDER_ID in .env.local."}
          </p>
        </div>
      </div>

      <div className="admin-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ fontFamily: "var(--ff-body)", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--line)", background: "var(--ivory-2)" }}>
                {["Wedding", "Drive Folder ID", "Last Synced", "Action"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(weddings || []).map((w) => (
                <tr key={w.id} style={{ borderBottom: "1px solid var(--line)" }}>
                  <td className="px-4 py-3 font-semibold" style={{ color: "var(--heading)" }}>
                    {w.couple_name}
                  </td>
                  <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--muted)" }}>
                    {w.drive_folder_id || "Not connected"}
                  </td>
                  <td className="px-4 py-3" style={{ color: "var(--muted)" }}>
                    {w.last_synced_at ? formatDate(w.last_synced_at, "d MMM yyyy, HH:mm") : "Never"}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/weddings/${w.id}/drive`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white"
                      style={{ background: "var(--saffron-deep)" }}
                    >
                      <FolderSync size={13} /> Manage Sync
                    </Link>
                  </td>
                </tr>
              ))}
              {!weddings?.length && (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center" style={{ color: "var(--muted)" }}>
                    No weddings created yet.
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
