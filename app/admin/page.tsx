import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { formatDate, formatRelative } from "@/lib/utils";
import { Heart, Image as ImageIcon, MessageSquare, Calendar, TrendingUp, Clock } from "lucide-react";

export const metadata: Metadata = { title: "Admin Overview" };

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  // Parallel data fetching
  const [
    { count: totalWeddings    },
    { count: publishedWedding },
    { count: totalMedia       },
    { count: newEnquiries     },
    { count: totalBookings    },
    { data:  recentEnquiries  },
    { data:  upcomingBookings },
  ] = await Promise.all([
    supabase.from("weddings").select("*", { count: "exact", head: true }),
    supabase.from("weddings").select("*", { count: "exact", head: true }).eq("status", "PUBLISHED"),
    supabase.from("media").select("*", { count: "exact", head: true }),
    supabase.from("enquiries").select("*", { count: "exact", head: true }).eq("status", "NEW"),
    supabase.from("bookings").select("*", { count: "exact", head: true }),
    supabase.from("enquiries").select("id,name,event_type,created_at,status").order("created_at", { ascending: false }).limit(5),
    supabase.from("bookings").select("id,status,event_date,weddings(couple_name)").order("event_date", { ascending: true }).limit(5),
  ]);

  const stats = [
    { label: "Total Weddings",   value: totalWeddings    || 0, icon: Heart,       color: "var(--magenta)" },
    { label: "Published",        value: publishedWedding || 0, icon: TrendingUp,  color: "var(--emerald)" },
    { label: "Total Media",      value: totalMedia       || 0, icon: ImageIcon,   color: "var(--saffron-deep)" },
    { label: "New Enquiries",    value: newEnquiries     || 0, icon: MessageSquare, color: "#3b82f6" },
    { label: "Total Bookings",   value: totalBookings    || 0, icon: Calendar,    color: "#8b5cf6" },
  ];

  const enquiryStatusColor: Record<string, string> = {
    NEW: "badge-blue", CONTACTED: "badge-yellow", FOLLOW_UP: "badge-yellow",
    CONVERTED: "badge-green", CLOSED: "badge-gray",
  };

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .3rem" }}>
          Dashboard Overview
        </h1>
        <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0 }}>
          Sassy Soul Creation PhotoFilms — Admin Panel
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="admin-card flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="m-0 text-xs font-bold tracking-widest uppercase" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                {label}
              </p>
              <Icon size={16} style={{ color }} />
            </div>
            <p
              className="m-0 text-3xl font-bold"
              style={{ fontFamily: "var(--ff-display)", color: "var(--heading)" }}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent enquiries */}
        <div className="admin-card">
          <div className="flex items-center justify-between mb-4">
            <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.2rem", color: "var(--heading)", margin: 0 }}>
              Recent Enquiries
            </h2>
            <a href="/admin/enquiries" className="text-sm" style={{ color: "var(--magenta)", fontFamily: "var(--ff-body)" }}>
              View all →
            </a>
          </div>
          {!recentEnquiries?.length ? (
            <p className="text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>No enquiries yet.</p>
          ) : (
            <ul className="list-none m-0 p-0 space-y-3">
              {recentEnquiries.map(e => (
                <li key={e.id} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="m-0 text-sm font-semibold" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
                      {e.name}
                    </p>
                    <p className="m-0 text-xs" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                      {e.event_type || "General"} · {formatRelative(e.created_at)}
                    </p>
                  </div>
                  <span className={`badge ${enquiryStatusColor[e.status] || "badge-gray"}`}>
                    {e.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Upcoming bookings */}
        <div className="admin-card">
          <div className="flex items-center justify-between mb-4">
            <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.2rem", color: "var(--heading)", margin: 0 }}>
              Upcoming Events
            </h2>
            <a href="/admin/bookings" className="text-sm" style={{ color: "var(--magenta)", fontFamily: "var(--ff-body)" }}>
              View all →
            </a>
          </div>
          {!upcomingBookings?.length ? (
            <p className="text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>No upcoming bookings.</p>
          ) : (
            <ul className="list-none m-0 p-0 space-y-3">
              {upcomingBookings.map(b => (
                <li key={b.id} className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Clock size={14} style={{ color: "var(--saffron)", flexShrink: 0 }} />
                    <div>
                      <p className="m-0 text-sm font-semibold" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
                        {(b.weddings as { couple_name?: string } | null)?.couple_name || "Wedding"}
                      </p>
                      <p className="m-0 text-xs" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                        {formatDate(b.event_date)}
                      </p>
                    </div>
                  </div>
                  <span className="badge badge-blue">{b.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-6">
        <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.2rem", color: "var(--heading)", marginBottom: "1rem" }}>
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          {[
            { label: "Add Wedding",    href: "/admin/weddings/new"   },
            { label: "Add Portfolio",  href: "/admin/portfolio/new"  },
            { label: "Add Package",    href: "/admin/packages/new"   },
            { label: "Drive Sync",     href: "/admin/drive"          },
            { label: "Site Settings",  href: "/admin/settings"       },
          ].map(a => (
            <a
              key={a.href}
              href={a.href}
              className="px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all hover:bg-magenta hover:text-white hover:border-magenta"
              style={{ borderColor: "var(--magenta)", color: "var(--magenta)", fontFamily: "var(--ff-body)", textDecoration: "none" }}
            >
              {a.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
