"use client";

import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, Download, Play } from "lucide-react";

export interface LightboxItem {
  id: string;
  src: string;
  fullSrc?: string;
  downloadUrl?: string;
  title?: string;
  category?: string | null;
  type: "IMAGE" | "VIDEO";
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
  allowDownload?: boolean;
}

export function Lightbox({
  items,
  index,
  onClose,
  onChangeIndex,
  allowDownload = false,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  const isOpen = index !== null && index >= 0 && index < items.length;
  const current = isOpen ? items[index] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    setImgLoaded(false);
  }, [index]);

  useEffect(() => {
    if (!isOpen || index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onChangeIndex((index - 1 + items.length) % items.length);
      } else if (e.key === "ArrowRight") {
        onChangeIndex((index + 1) % items.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, index, items.length, onClose, onChangeIndex]);

  if (!isOpen || !current || index === null) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const prev = () => onChangeIndex((index - 1 + items.length) % items.length);
  const next = () => onChangeIndex((index + 1) % items.length);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const diff = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(diff) > 50) {
          if (diff > 0) prev();
          else next();
        }
        touchStartX.current = null;
      }}
      className="fixed inset-0 z-50 m-0 h-screen w-screen max-h-none max-w-none bg-black/92 p-0 text-white backdrop:bg-black/80"
      aria-label="Media lightbox"
    >
      <div className="relative flex h-full w-full flex-col items-center justify-center p-4 md:p-10">
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <span
              className="text-xs tracking-widest uppercase text-white/70"
              style={{ fontFamily: "var(--ff-body)" }}
            >
              {index + 1} / {items.length}
            </span>
            {current.category && (
              <span
                className="rounded-full px-3 py-0.5 text-xs"
                style={{ background: "rgba(255,255,255,0.12)", fontFamily: "var(--ff-body)" }}
              >
                {current.category}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {allowDownload && (current.downloadUrl || current.fullSrc || current.src) && (
              <a
                href={current.downloadUrl || current.fullSrc || current.src}
                download={current.title || "sassy-soul-media"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                style={{ background: "rgba(255,255,255,0.12)", fontFamily: "var(--ff-body)" }}
              >
                <Download size={14} /> Download
              </a>
            )}
            <button
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/20"
              style={{ background: "rgba(255,255,255,0.12)", border: "none", cursor: "pointer" }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation buttons */}
        {items.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous media"
              className="absolute left-3 md:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/20"
              style={{ background: "rgba(255,255,255,0.12)", border: "none", cursor: "pointer" }}
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              aria-label="Next media"
              className="absolute right-3 md:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/20"
              style={{ background: "rgba(255,255,255,0.12)", border: "none", cursor: "pointer" }}
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        {/* Main media */}
        <div className="relative flex max-h-[82vh] max-w-[90vw] items-center justify-center">
          {current.type === "VIDEO" ? (
            <video
              key={current.id}
              src={current.fullSrc || current.src}
              controls
              autoPlay
              playsInline
              className="max-h-[80vh] max-w-full rounded-xl shadow-2xl"
            />
          ) : (
            <>
              {!imgLoaded && (
                <div className="flex h-64 w-64 items-center justify-center">
                  <Play className="hidden" />
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                </div>
              )}
              <img
                key={current.id}
                src={current.fullSrc || current.src}
                alt={current.title || "Wedding photograph"}
                onLoad={() => setImgLoaded(true)}
                className={`max-h-[82vh] max-w-full rounded-lg object-contain shadow-2xl transition-opacity duration-200 ${
                  imgLoaded ? "opacity-100" : "opacity-0 absolute"
                }`}
              />
            </>
          )}
        </div>

        {/* Caption */}
        {current.title && (
          <p
            className="mt-4 text-center text-sm text-white/80"
            style={{ fontFamily: "var(--ff-body)" }}
          >
            {current.title}
          </p>
        )}
      </div>
    </dialog>
  );
}
