import Link from "next/link";
import { OrnamentSVG, RangoliSVG } from "@/components/brand";

export default function NotFound() {
  return (
    <div
      className="min-h-[75vh] flex flex-col items-center justify-center px-6 py-20 text-center"
      style={{ background: "var(--ivory)" }}
    >
      <RangoliSVG
        className="w-20 h-20 mb-6 opacity-70"
        style={{
          ["--r1" as string]: "var(--saffron)",
          ["--r2" as string]: "var(--magenta)",
          ["--r3" as string]: "var(--gold)",
          ["--r4" as string]: "var(--emerald)",
        } as React.CSSProperties}
      />
      <span className="eyebrow">404 — Page Not Found</span>
      <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.2rem, 2rem + 2.5vw, 3.5rem)", color: "var(--heading)", margin: "0 0 0.5rem" }}>
        This frame seems to be missing
      </h1>
      <OrnamentSVG className="mx-auto my-3" />
      <p style={{ color: "var(--muted)", maxWidth: "440px", fontFamily: "var(--ff-body)", lineHeight: 1.7 }}>
        The page you&apos;re looking for may have moved or is no longer available.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="px-6 py-3 rounded-full text-sm font-semibold text-white"
          style={{ background: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
        >
          Back to Home
        </Link>
        <Link
          href="/portfolio"
          className="px-6 py-3 rounded-full text-sm font-semibold border-2"
          style={{ borderColor: "var(--magenta-deep)", color: "var(--magenta-deep)", fontFamily: "var(--ff-body)" }}
        >
          View Portfolio
        </Link>
      </div>
    </div>
  );
}
