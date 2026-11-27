"use client";

import { useState } from "react";
import { Play, Download } from "lucide-react";
import { Lightbox, type LightboxItem } from "./Lightbox";

export interface GalleryMediaItem {
  id: string;
  file_name: string;
  media_type: "IMAGE" | "VIDEO" | "OTHER" | null;
  category: string | null;
  source: "GOOGLE_DRIVE" | "SUPABASE_STORAGE";
  drive_file_id: string | null;
  drive_web_url: string | null;
  drive_thumbnail_url: string | null;
  storage_path: string | null;
}

export function resolveMediaSrc(item: GalleryMediaItem, size = 800): string {
  if (item.source === "GOOGLE_DRIVE" && item.drive_file_id) {
    return `/api/drive/thumbnail?fileId=${encodeURIComponent(item.drive_file_id)}&size=${size}`;
  }
  if (item.storage_path) {
    return item.storage_path;
  }
  return item.drive_thumbnail_url || "";
}

interface MasonryGridProps {
  media: GalleryMediaItem[];
  allowDownload?: boolean;
  emptyMessage?: string;
}

export function MasonryGrid({
  media,
  allowDownload = false,
  emptyMessage = "No media items in this gallery yet.",
}: MasonryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!media.length) {
    return (
      <div
        className="rounded-2xl border p-12 text-center"
        style={{ background: "var(--ivory-2)", borderColor: "var(--line)" }}
      >
        <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0 }}>
          {emptyMessage}
        </p>
      </div>
    );
  }

  const lightboxItems: LightboxItem[] = media.map((m) => ({
    id: m.id,
    src: resolveMediaSrc(m, 800),
    fullSrc:
      m.media_type === "VIDEO"
        ? m.storage_path || m.drive_web_url || resolveMediaSrc(m, 1600)
        : resolveMediaSrc(m, 1600),
    downloadUrl: m.storage_path || m.drive_web_url || undefined,
    title: m.file_name,
    category: m.category,
    type: m.media_type === "VIDEO" ? "VIDEO" : "IMAGE",
  }));

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {media.map((item, idx) => {
          const thumbSrc = resolveMediaSrc(item, 800);
          const isVideo = item.media_type === "VIDEO";

          return (
            <div
              key={item.id}
              onClick={() => setSelectedIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedIndex(idx);
                }
              }}
              className="group relative mb-4 break-inside-avoid overflow-hidden rounded-xl border cursor-pointer transition-transform duration-300 hover:-translate-y-0.5"
              style={{ borderColor: "var(--line)", background: "var(--ivory-2)" }}
            >
              {thumbSrc ? (
                <img
                  src={thumbSrc}
                  alt={item.file_name}
                  loading="lazy"
                  className="block w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center text-sm" style={{ color: "var(--muted)" }}>
                  {item.file_name}
                </div>
              )}

              {isVideo && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/40">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg"
                    style={{ background: "var(--saffron-deep)" }}
                  >
                    <Play size={20} fill="currentColor" />
                  </div>
                </div>
              )}

              {/* Hover overlay */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="min-w-0">
                  {item.category && (
                    <span
                      className="inline-block rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/90 mb-1"
                      style={{ background: "rgba(180,80,10,0.85)", fontFamily: "var(--ff-body)" }}
                    >
                      {item.category}
                    </span>
                  )}
                  <p className="truncate text-xs text-white/90 m-0" style={{ fontFamily: "var(--ff-body)" }}>
                    {item.file_name}
                  </p>
                </div>

                {allowDownload && (item.storage_path || item.drive_web_url) && (
                  <a
                    href={item.storage_path || item.drive_web_url || "#"}
                    download={item.file_name}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="pointer-events-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/35"
                    title="Download"
                  >
                    <Download size={14} />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Lightbox
        items={lightboxItems}
        index={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onChangeIndex={setSelectedIndex}
        allowDownload={allowDownload}
      />
    </>
  );
}
