"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <div
      className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 text-center"
      style={{ background: "var(--ivory)" }}
    >
      <span className="eyebrow">Something Went Wrong</span>
      <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "2.2rem", color: "var(--heading)", margin: "0 0 0.75rem" }}>
        We hit an unexpected pause
      </h1>
      <p style={{ color: "var(--muted)", maxWidth: "460px", fontFamily: "var(--ff-body)", lineHeight: 1.7 }}>
        Please try refreshing the page or return to the homepage.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          onClick={reset}
          className="px-6 py-3 rounded-full text-sm font-semibold text-white"
          style={{ background: "var(--saffron-deep)", border: "none", cursor: "pointer", fontFamily: "var(--ff-body)" }}
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-full text-sm font-semibold border-2"
          style={{ borderColor: "var(--magenta-deep)", color: "var(--magenta-deep)", fontFamily: "var(--ff-body)" }}
        >
          Home
        </Link>
      </div>
    </div>
  );
}
