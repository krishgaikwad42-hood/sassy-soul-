"use client";

import Link from "next/link";
import { useState } from "react";
import { ToranStrip, RangoliSVG } from "@/components/brand";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home",         href: "/" },
  { label: "Portfolio",    href: "/portfolio" },
  { label: "Weddings",     href: "/weddings" },
  { label: "Services",     href: "/services" },
  { label: "Packages",     href: "/packages" },
  { label: "About",        href: "/about" },
  { label: "Contact",      href: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "rgba(255,248,238,.94)",
        backdropFilter: "blur(10px)",
        boxShadow: open ? "0 10px 30px -18px rgba(79,13,48,.45)" : undefined,
      }}
    >
      <ToranStrip small />

      <nav className="container mx-auto flex items-center justify-between px-6 py-3" aria-label="Primary">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 no-underline"
          aria-label="Sassy Soul Creation PhotoFilms — home"
        >
          <span
            className="relative flex items-center justify-center gap-1 w-12 h-12 rounded-full text-gold-soft font-display text-base"
            style={{ background: "var(--magenta-deep)", boxShadow: "inset 0 0 0 3px var(--magenta-deep), inset 0 0 0 4.5px var(--gold)" }}
          >
            <span style={{ fontFamily: "var(--ff-display)" }}>S</span>
            <span className="w-1 h-1 rotate-45" style={{ background: "var(--marigold)" }} />
            <span style={{ fontFamily: "var(--ff-display)" }}>S</span>
            {/* Background rangoli */}
            <RangoliSVG
              className="absolute inset-0 w-full h-full opacity-20"
              style={{ ["--r1" as string]: "#e8cf8f", ["--r2" as string]: "#e8cf8f", ["--r3" as string]: "#e8cf8f", ["--r4" as string]: "#e8cf8f" } as React.CSSProperties}
            />
          </span>
          <span className="hidden sm:block" style={{ fontFamily: "var(--ff-display)", fontSize: "1.1rem", color: "var(--heading)", lineHeight: 1.2 }}>
            Sassy Soul<br/>
            <span style={{ color: "var(--saffron)", fontSize: ".8em" }}>Creation PhotoFilms</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden xl:flex items-center gap-1 list-none m-0 p-0">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="px-3 py-2 rounded-full text-sm font-semibold transition-colors hover:text-magenta"
                style={{ color: "var(--ink)", fontFamily: "var(--ff-body)" }}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <Link
              href="/enquire"
              className="px-4 py-2 rounded-full text-sm font-semibold text-white transition-all hover:scale-[1.02]"
              style={{ background: "var(--saffron-deep)", boxShadow: "0 10px 24px -10px rgba(180,80,10,.7)" }}
            >
              Enquire Now
            </Link>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="xl:hidden p-2 rounded-xl border"
          style={{ borderColor: "var(--line)" }}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} style={{ color: "var(--heading)" }} /> : <Menu size={20} style={{ color: "var(--heading)" }} />}
        </button>
      </nav>

      {/* Mobile nav */}
      {open && (
        <div className="xl:hidden border-t" style={{ borderColor: "var(--line)", background: "var(--ivory)" }}>
          <ul className="container mx-auto px-6 py-4 list-none m-0 flex flex-col gap-1">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 border-b font-semibold"
                  style={{ borderColor: "var(--line)", color: "var(--ink)", fontFamily: "var(--ff-body)" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link
                href="/enquire"
                onClick={() => setOpen(false)}
                className="block w-full text-center py-3 rounded-full font-semibold text-white"
                style={{ background: "var(--saffron-deep)" }}
              >
                Enquire Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
