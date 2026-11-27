"use client";

import { useEffect, useState } from "react";
import { UserPlus } from "lucide-react";

interface ClientProfile {
  id: string;
  full_name: string | null;
  phone: string | null;
}

interface WeddingOption {
  id: string;
  couple_name: string;
}

interface Assignment {
  id: string;
  wedding_id: string;
  client_id: string;
}

export default function AdminClientsPage() {
  const [clients, setClients] = useState<ClientProfile[]>([]);
  const [weddings, setWeddings] = useState<WeddingOption[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedClient, setSelectedClient] = useState("");
  const [selectedWedding, setSelectedWedding] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    const [cRes, wRes] = await Promise.all([
      fetch("/api/admin/clients"),
      fetch("/api/admin/weddings"),
    ]);
    if (cRes.ok) {
      const cData = await cRes.json();
      setClients(cData.clients || []);
      setAssignments(cData.assignments || []);
    }
    if (wRes.ok) {
      const wData = await wRes.json();
      setWeddings(wData.weddings || []);
    }
  };

  useEffect(() => { load(); }, []);

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient || !selectedWedding) return;
    const res = await fetch("/api/admin/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_id: selectedClient, wedding_id: selectedWedding }),
    });
    if (res.ok) {
      setMessage("Client assigned to wedding gallery.");
      load();
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .25rem" }}>
          Clients &amp; Private Access
        </h1>
        <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
          Link authenticated client accounts to their private wedding galleries
        </p>
      </div>

      <form onSubmit={handleAssign} className="admin-card space-y-4">
        <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.2rem", color: "var(--heading)", margin: 0 }}>
          Assign Client to Wedding
        </h2>
        {message && <p className="text-sm m-0" style={{ color: "#15803d" }}>{message}</p>}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
          >
            <option value="">Select Client...</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.full_name || c.id}</option>
            ))}
          </select>

          <select
            value={selectedWedding}
            onChange={(e) => setSelectedWedding(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
          >
            <option value="">Select Wedding...</option>
            {weddings.map((w) => (
              <option key={w.id} value={w.id}>{w.couple_name}</option>
            ))}
          </select>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ background: "var(--saffron-deep)", border: "none", cursor: "pointer" }}
          >
            <UserPlus size={15} /> Grant Access
          </button>
        </div>
      </form>

      <div className="admin-card overflow-hidden p-0">
        <table className="w-full text-sm" style={{ fontFamily: "var(--ff-body)", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--line)", background: "var(--ivory-2)" }}>
              {["Client", "Phone", "Assigned Weddings"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => {
              const linked = assignments
                .filter((a) => a.client_id === c.id)
                .map((a) => weddings.find((w) => w.id === a.wedding_id)?.couple_name || a.wedding_id);
              return (
                <tr key={c.id} style={{ borderBottom: "1px solid var(--line)" }}>
                  <td className="px-4 py-3 font-semibold" style={{ color: "var(--heading)" }}>{c.full_name || "Unnamed Client"}</td>
                  <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{c.phone || "—"}</td>
                  <td className="px-4 py-3" style={{ color: "var(--ink)" }}>{linked.length ? linked.join(", ") : "None"}</td>
                </tr>
              );
            })}
            {!clients.length && (
              <tr>
                <td colSpan={3} className="px-4 py-12 text-center" style={{ color: "var(--muted)" }}>
                  No client accounts yet. Create client users in Supabase Auth to assign galleries.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
