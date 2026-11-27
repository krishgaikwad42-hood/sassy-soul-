"use client";

import { useState } from "react";
import { FolderSync, AlertCircle, CheckCircle, ExternalLink, Clock } from "lucide-react";

// This is a client component — Drive config check is done server-side
// Status is passed as props from the server page

export function DrivePanel({
  weddingId,
  weddingName,
  driveFolderId,
  lastSyncedAt,
  driveConfigured,
}: {
  weddingId: string;
  weddingName: string;
  driveFolderId: string | null;
  lastSyncedAt: string | null;
  driveConfigured: boolean;
}) {
  const [folderId, setFolderId] = useState(driveFolderId || "");
  const [syncing, setSyncing]   = useState(false);
  const [result, setResult]     = useState<{ success: boolean; added?: number; updated?: number; stale?: number; totalScanned?: number; error?: string } | null>(null);
  const [verifyStatus, setVerifyStatus] = useState<"idle" | "verifying" | "ok" | "error">("idle");
  const [verifyError, setVerifyError]   = useState("");
  const [verifiedName, setVerifiedName] = useState("");

  const handleVerify = async () => {
    if (!folderId) return;
    setVerifyStatus("verifying");
    const res = await fetch("/api/drive/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folderId }),
    });
    const data = await res.json();
    if (data.success) {
      setVerifyStatus("ok");
      setVerifiedName(data.folder?.name || "");
    } else {
      setVerifyStatus("error");
      setVerifyError(data.error || "Could not access folder");
    }
  };

  const handleSync = async () => {
    if (!folderId) return;
    setSyncing(true);
    setResult(null);
    const res = await fetch("/api/drive/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weddingId, folderId }),
    });
    const data = await res.json();
    setSyncing(false);
    setResult(data);
  };

  if (!driveConfigured) {
    return (
      <div
        className="rounded-[14px] p-6 border"
        style={{ background: "#fff7ed", borderColor: "#fed7aa" }}
      >
        <div className="flex items-start gap-3">
          <AlertCircle size={20} style={{ color: "#ea580c", flexShrink: 0, marginTop: 2 }} />
          <div>
            <p className="m-0 font-semibold" style={{ color: "#7c2d12", fontFamily: "var(--ff-body)" }}>
              Google Drive Not Configured
            </p>
            <p className="mt-2 text-sm" style={{ color: "#9a3412", fontFamily: "var(--ff-body)" }}>
              Google Drive integration requires a Service Account. Follow the setup guide to configure credentials.
            </p>
            <a
              href="/docs/google-cloud-setup.md"
              className="inline-flex items-center gap-1 mt-3 text-sm font-semibold"
              style={{ color: "#ea580c", fontFamily: "var(--ff-body)" }}
            >
              View Setup Guide <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-card">
      <h3 style={{ fontFamily: "var(--ff-display)", fontSize: "1.2rem", color: "var(--heading)", marginBottom: "1.2rem" }}>
        Google Drive Integration
      </h3>

      {/* Wedding info */}
      <div className="mb-4 p-3 rounded-xl" style={{ background: "var(--ivory-2)" }}>
        <p className="m-0 text-sm font-semibold" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
          {weddingName}
        </p>
        {lastSyncedAt && (
          <p className="m-0 text-xs flex items-center gap-1 mt-1" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
            <Clock size={12} /> Last synced: {new Date(lastSyncedAt).toLocaleString()}
          </p>
        )}
      </div>

      {/* Folder ID input */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
          Drive Folder ID
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={folderId}
            onChange={e => { setFolderId(e.target.value); setVerifyStatus("idle"); }}
            placeholder="1UhvpKmximz4IVAb7F1VAwSktg5uW9D30"
            className="flex-1 px-3 py-2 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
          />
          <button
            onClick={handleVerify}
            disabled={!folderId || verifyStatus === "verifying"}
            className="px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all disabled:opacity-50"
            style={{ borderColor: "var(--magenta)", color: "var(--magenta)", fontFamily: "var(--ff-body)", background: "transparent", cursor: "pointer" }}
          >
            {verifyStatus === "verifying" ? "Checking..." : "Verify"}
          </button>
        </div>
        <p className="mt-1 text-xs" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
          Paste the Drive folder ID or the full Drive URL.
        </p>

        {verifyStatus === "ok" && (
          <div className="flex items-center gap-2 mt-2 text-sm" style={{ color: "#065f46", fontFamily: "var(--ff-body)" }}>
            <CheckCircle size={15} /> Folder accessible: <strong>{verifiedName}</strong>
          </div>
        )}
        {verifyStatus === "error" && (
          <div className="flex items-center gap-2 mt-2 text-sm" style={{ color: "#991b1b", fontFamily: "var(--ff-body)" }}>
            <AlertCircle size={15} /> {verifyError}
          </div>
        )}
      </div>

      {/* Sync button */}
      <button
        onClick={handleSync}
        disabled={syncing || !folderId}
        className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ background: "var(--saffron-deep)", border: "none", cursor: "pointer", fontFamily: "var(--ff-body)" }}
      >
        <FolderSync size={16} className={syncing ? "animate-spin" : ""} />
        {syncing ? "Syncing..." : "Sync Now"}
      </button>

      {/* Sync stages */}
      {syncing && (
        <div className="mt-4 p-4 rounded-xl text-sm" style={{ background: "var(--ivory-2)", fontFamily: "var(--ff-body)", color: "var(--muted)" }}>
          Connecting → Scanning folders → Comparing files → Updating database...
        </div>
      )}

      {/* Result */}
      {result && (
        <div
          className="mt-4 p-4 rounded-xl"
          style={{
            background: result.success ? "#f0fdf4" : "#fef2f2",
            border: `1px solid ${result.success ? "#86efac" : "#fca5a5"}`,
            fontFamily: "var(--ff-body)",
          }}
        >
          {result.success ? (
            <>
              <p className="m-0 font-semibold" style={{ color: "#065f46" }}>✓ Sync complete!</p>
              <div className="grid grid-cols-3 gap-3 mt-3">
                {[
                  { label: "Added",   value: result.added   || 0 },
                  { label: "Updated", value: result.updated || 0 },
                  { label: "Stale",   value: result.stale   || 0 },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center p-2 rounded-lg bg-white">
                    <p className="m-0 text-xl font-bold" style={{ color: "#065f46", fontFamily: "var(--ff-display)" }}>{value}</p>
                    <p className="m-0 text-xs" style={{ color: "#6b7280" }}>{label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-2 m-0 text-xs" style={{ color: "#6b7280" }}>
                Total scanned: {result.totalScanned || 0} files
              </p>
            </>
          ) : (
            <>
              <p className="m-0 font-semibold" style={{ color: "#991b1b" }}>Sync failed</p>
              <p className="mt-1 m-0 text-sm" style={{ color: "#7f1d1d" }}>{result.error}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
