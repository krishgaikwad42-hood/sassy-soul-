import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import { formatDate, formatRelative } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, Eye, FolderSync, Settings } from "lucide-react";

export const metadata: Metadata = { title: "Wedding Detail — Admin" };

export default async function WeddingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: wedding } = await supabase
    .from("weddings")
    .select("*")
    .eq("id", id)
    .single();

  if (!wedding) notFound();

  const { count: mediaCount } = await supabase
    .from("media")
    .select("*", { count: "exact", head: true })
    .eq("wedding_id", id);

  const { data: clients } = await supabase
    .from("wedding_clients")
    .select("client_id, profiles(full_name, role)")
    .eq("wedding_id", id);

  const statusColor: Record<string, string> = {
    PUBLISHED: "badge-green", DRAFT: "badge-gray", ARCHIVED: "badge-yellow",
  };

  return (
    <div className="max-w-4xl">
      {/* Back */}
      <Link
        href="/admin/weddings"
        className="inline-flex items-center gap-1.5 text-sm mb-6"
        style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}
      >
        <ArrowLeft size={15} /> All Weddings
      </Link>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .3rem" }}>
            {wedding.couple_name}
          </h1>
          <div className="flex items-center gap-2">
            <span className={`badge ${statusColor[wedding.status]}`}>{wedding.status}</span>
            {wedding.featured && <span className="badge badge-magenta">Featured</span>}
            {wedding.private_gallery_enabled && <span className="badge badge-blue">Private Gallery</span>}
          </div>
        </div>
        <div className="flex gap-2">
          {wedding.status === "PUBLISHED" && (
            <Link
              href={`/weddings/${wedding.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border"
              style={{ borderColor: "var(--line)", color: "var(--muted)", fontFamily: "var(--ff-body)" }}
            >
              <Eye size={14} /> View Public
            </Link>
          )}
          {wedding.drive_folder_id && (
            <Link
              href={`/admin/weddings/${id}/drive`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border"
              style={{ borderColor: "var(--saffron)", color: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
            >
              <FolderSync size={14} /> Sync Drive
            </Link>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Details */}
        <div className="admin-card">
          <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.1rem", color: "var(--heading)", marginBottom: "1rem" }}>
            Wedding Details
          </h2>
          <dl className="space-y-3">
            {[
              { label: "Bride", value: wedding.bride_name },
              { label: "Groom", value: wedding.groom_name },
              { label: "Date", value: formatDate(wedding.wedding_date) },
              { label: "Location", value: wedding.location },
              { label: "Venue", value: wedding.venue },
              { label: "Slug", value: `/${wedding.slug}` },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-3">
                <dt className="w-20 text-xs font-bold uppercase tracking-wider flex-shrink-0 pt-0.5" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                  {label}
                </dt>
                <dd className="m-0 text-sm" style={{ color: "var(--ink)", fontFamily: "var(--ff-body)" }}>
                  {value || "—"}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Stats */}
        <div className="space-y-5">
          <div className="admin-card">
            <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.1rem", color: "var(--heading)", marginBottom: "1rem" }}>
              Media
            </h2>
            <p className="text-3xl font-bold m-0" style={{ fontFamily: "var(--ff-display)", color: "var(--magenta)" }}>
              {mediaCount || 0}
            </p>
            <p className="m-0 text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>files indexed</p>
            <div className="mt-3 flex gap-2">
              <Link
                href={`/admin/media?wedding=${id}`}
                className="text-sm font-semibold"
                style={{ color: "var(--magenta)", fontFamily: "var(--ff-body)" }}
              >
                View Media →
              </Link>
            </div>
          </div>

          <div className="admin-card">
            <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.1rem", color: "var(--heading)", marginBottom: "1rem" }}>
              Google Drive
            </h2>
            {wedding.drive_folder_id ? (
              <>
                <p className="m-0 text-sm" style={{ fontFamily: "var(--ff-body)" }}>
                  <span className="badge badge-blue">Connected</span>
                </p>
                <p className="mt-2 m-0 text-xs" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                  {wedding.drive_folder_name || "Folder ID: " + wedding.drive_folder_id}
                </p>
                {wedding.last_synced_at && (
                  <p className="mt-1 m-0 text-xs" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                    Last sync: {formatRelative(wedding.last_synced_at)}
                  </p>
                )}
                <Link href={`/admin/weddings/${id}/drive`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}>
                  <FolderSync size={14} /> Sync Now
                </Link>
              </>
            ) : (
              <p className="m-0 text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                Not connected.{" "}
                <Link href={`/admin/weddings/${id}/drive`} style={{ color: "var(--magenta)" }}>Connect Drive →</Link>
              </p>
            )}
          </div>
        </div>

        {/* Clients */}
        <div className="admin-card md:col-span-2">
          <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.1rem", color: "var(--heading)", marginBottom: "1rem" }}>
            Private Gallery Access
          </h2>
          <div className="flex items-center gap-2 mb-3">
            <span className={`badge ${wedding.private_gallery_enabled ? "badge-green" : "badge-gray"}`}>
              {wedding.private_gallery_enabled ? "Enabled" : "Disabled"}
            </span>
            <span className={`badge ${wedding.downloads_enabled ? "badge-blue" : "badge-gray"}`}>
              Downloads: {wedding.downloads_enabled ? "On" : "Off"}
            </span>
          </div>
          {!clients?.length ? (
            <p className="text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>No clients assigned yet.</p>
          ) : (
            <ul className="list-none m-0 p-0 space-y-2">
              {clients.map(c => (
                <li key={c.client_id} className="text-sm" style={{ color: "var(--ink)", fontFamily: "var(--ff-body)" }}>
                  {(c.profiles as { full_name?: string } | null)?.full_name || c.client_id}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
