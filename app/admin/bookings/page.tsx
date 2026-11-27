"use client";

import { useEffect, useState } from "react";
import { formatCurrency, formatDate } from "@/lib/utils";

interface Booking {
  id: string;
  event_date: string | null;
  total_amount: number | null;
  advance_paid: number;
  remaining: number | null;
  status: string;
  notes: string | null;
}

const STATUSES = ["ENQUIRY", "DISCUSSION", "CONFIRMED", "ADVANCE_PAID", "COMPLETED", "CANCELLED"];

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState("ALL");

  const load = async () => {
    const res = await fetch("/api/admin/bookings");
    if (res.ok) {
      const data = await res.json();
      setBookings(data.bookings || []);
    }
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/admin/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    load();
  };

  const visible = filter === "ALL" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .25rem" }}>
            Bookings
          </h1>
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
            Track confirmed dates, advances, and balances
          </p>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border text-sm"
          style={{ borderColor: "var(--line)", background: "var(--card)" }}
        >
          <option value="ALL">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="admin-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ fontFamily: "var(--ff-body)", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--line)", background: "var(--ivory-2)" }}>
                {["Event Date", "Total", "Advance Paid", "Remaining", "Status", "Notes"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((b) => (
                <tr key={b.id} style={{ borderBottom: "1px solid var(--line)" }}>
                  <td className="px-4 py-3">{formatDate(b.event_date)}</td>
                  <td className="px-4 py-3">{formatCurrency(b.total_amount)}</td>
                  <td className="px-4 py-3">{formatCurrency(b.advance_paid)}</td>
                  <td className="px-4 py-3 font-semibold" style={{ color: "var(--heading)" }}>{formatCurrency(b.remaining)}</td>
                  <td className="px-4 py-3">
                    <select
                      value={b.status}
                      onChange={(e) => updateStatus(b.id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg border text-xs"
                      style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-xs max-w-xs truncate" style={{ color: "var(--muted)" }}>
                    {b.notes || "—"}
                  </td>
                </tr>
              ))}
              {!visible.length && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center" style={{ color: "var(--muted)" }}>
                    No bookings found.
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
