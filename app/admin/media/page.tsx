import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { formatFileSize } from "@/lib/utils";
import { Image as ImageIcon, Film } from "lucide-react";

export const metadata: Metadata = { title: "Media Manager — Admin" };

export default async function AdminMediaPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; visibility?: string }>;
}) {
  const { type, visibility } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("media")
    .select("id,file_name,media_type,visibility,category,source,drive_file_id,storage_path,file_size,sync_status,created_at")
    .order("created_at", { ascending: false })
    .limit(80);

  if (type && ["IMAGE", "VIDEO"].includes(type)) {
    query = query.eq("media_type", type as "IMAGE" | "VIDEO");
  }
  if (visibility && ["PUBLIC", "PRIVATE", "HIDDEN"].includes(visibility)) {
    query = query.eq("visibility", visibility as "PUBLIC" | "PRIVATE" | "HIDDEN");
  }

  const { data: items } = await query;

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .25rem" }}>
            Media Library
          </h1>
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
            Showing {items?.length || 0} synced &amp; uploaded media records
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs" style={{ fontFamily: "var(--ff-body)" }}>
          {[
            { label: "All", href: "/admin/media" },
            { label: "Photos", href: "/admin/media?type=IMAGE" },
            { label: "Videos", href: "/admin/media?type=VIDEO" },
            { label: "Public", href: "/admin/media?visibility=PUBLIC" },
            { label: "Private", href: "/admin/media?visibility=PRIVATE" },
          ].map((f) => (
            <a
              key={f.label}
              href={f.href}
              className="px-3 py-1.5 rounded-full border font-semibold"
              style={{ borderColor: "var(--line)", background: "var(--card)", color: "var(--heading)" }}
            >
              {f.label}
            </a>
          ))}
        </div>
      </div>

      {!items?.length ? (
        <div className="admin-card text-center py-14">
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0 }}>
            No media items found. Connect a Google Drive folder on a wedding and run Sync.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.map((m) => {
            const thumb =
              m.source === "GOOGLE_DRIVE" && m.drive_file_id
                ? `/api/drive/thumbnail?fileId=${encodeURIComponent(m.drive_file_id)}&size=400`
                : m.storage_path || "";

            return (
              <div key={m.id} className="admin-card p-2.5 overflow-hidden">
                <div className="aspect-[4/3] rounded-lg overflow-hidden mb-2 flex items-center justify-center" style={{ background: "var(--ivory-2)" }}>
                  {thumb ? (
                    <img src={thumb} alt={m.file_name} className="w-full h-full object-cover" loading="lazy" />
                  ) : m.media_type === "VIDEO" ? (
                    <Film size={24} style={{ color: "var(--muted)" }} />
                  ) : (
                    <ImageIcon size={24} style={{ color: "var(--muted)" }} />
                  )}
                </div>
                <p className="m-0 text-xs font-semibold truncate" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
                  {m.file_name}
                </p>
                <div className="flex items-center justify-between mt-1 text-[11px]" style={{ color: "var(--muted)" }}>
                  <span>{m.visibility}</span>
                  <span>{formatFileSize(m.file_size)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
