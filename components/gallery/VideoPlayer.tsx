"use client";

import { ExternalLink, Film } from "lucide-react";

interface VideoPlayerProps {
  src?: string | null;
  driveWebUrl?: string | null;
  poster?: string | null;
  title?: string;
}

export function VideoPlayer({ src, driveWebUrl, poster, title }: VideoPlayerProps) {
  if (src) {
    return (
      <div className="overflow-hidden rounded-2xl border bg-black" style={{ borderColor: "var(--line)" }}>
        <video
          src={src}
          poster={poster || undefined}
          controls
          playsInline
          className="aspect-video w-full"
        />
        {title && (
          <div className="px-4 py-3" style={{ background: "var(--ivory-2)" }}>
            <p className="m-0 text-sm font-semibold" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
              {title}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="flex aspect-video flex-col items-center justify-center rounded-2xl border p-6 text-center"
      style={{ background: "var(--ivory-2)", borderColor: "var(--line)" }}
    >
      <Film size={32} style={{ color: "var(--saffron-deep)", marginBottom: "0.75rem" }} />
      <p className="m-0 text-sm font-semibold" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
        {title || "Wedding Film"}
      </p>
      {driveWebUrl && (
        <a
          href={driveWebUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
          style={{ background: "var(--magenta-deep)", fontFamily: "var(--ff-body)" }}
        >
          Watch in Drive <ExternalLink size={13} />
        </a>
      )}
    </div>
  );
}
