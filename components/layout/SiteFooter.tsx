import Link from "next/link";
import { ToranStrip, RangoliSVG, OrnamentSVG } from "@/components/brand";
import { Phone, Mail, Camera, MapPin, Heart } from "lucide-react";

// Site settings will be fetched server-side in production
// These are fallback placeholders shown when settings are not yet configured
const FOOTER_PLACEHOLDER = {
  brand: "Sassy Soul Creation PhotoFilms",
  tagline: "We tell your story in light and colour",
  phone: "[PLACEHOLDER] +91 XXXXX XXXXX",
  email: "[PLACEHOLDER] hello@example.com",
  instagram: "[PLACEHOLDER] @sassysoulcreation",
  location: "[PLACEHOLDER] Mumbai, Maharashtra",
  serviceAreas: "Mumbai · Pune · Delhi · Goa · Udaipur",
};

export function SiteFooter() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "var(--night)", color: "#fff" }}
    >
      {/* Block print pattern overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "var(--block-print)",
          backgroundRepeat: "repeat",
        }}
      />

      <div className="relative container mx-auto px-6 py-16">
        {/* Brand + tagline */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <RangoliSVG
              className="w-20 h-20 opacity-60"
              style={{
                ["--r1" as string]: "var(--saffron)",
                ["--r2" as string]: "var(--magenta)",
                ["--r3" as string]: "var(--gold)",
                ["--r4" as string]: "var(--emerald)",
              } as React.CSSProperties}
            />
          </div>
          <h2 className="text-3xl mb-2" style={{ color: "var(--gold-soft)", fontFamily: "var(--ff-display)" }}>
            {FOOTER_PLACEHOLDER.brand}
          </h2>
          <OrnamentSVG className="mx-auto opacity-60" />
          <p className="mt-3" style={{ color: "rgba(255,255,255,.65)", fontFamily: "var(--ff-body)" }}>
            {FOOTER_PLACEHOLDER.tagline}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: "var(--gold-soft)", fontFamily: "var(--ff-body)" }}>
              Get in Touch
            </h3>
            <ul className="space-y-3 list-none p-0 m-0">
              <li className="flex items-center gap-3" style={{ color: "rgba(255,255,255,.75)" }}>
                <Phone size={16} style={{ color: "var(--saffron)", flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--ff-body)", fontSize: ".95rem" }}>{FOOTER_PLACEHOLDER.phone}</span>
              </li>
              <li className="flex items-center gap-3" style={{ color: "rgba(255,255,255,.75)" }}>
                <Mail size={16} style={{ color: "var(--saffron)", flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--ff-body)", fontSize: ".95rem" }}>{FOOTER_PLACEHOLDER.email}</span>
              </li>
              <li className="flex items-center gap-3" style={{ color: "rgba(255,255,255,.75)" }}>
                <Camera size={16} style={{ color: "var(--saffron)", flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--ff-body)", fontSize: ".95rem" }}>{FOOTER_PLACEHOLDER.instagram}</span>
              </li>
              <li className="flex items-center gap-3" style={{ color: "rgba(255,255,255,.75)" }}>
                <MapPin size={16} style={{ color: "var(--saffron)", flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--ff-body)", fontSize: ".95rem" }}>{FOOTER_PLACEHOLDER.location}</span>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: "var(--gold-soft)", fontFamily: "var(--ff-body)" }}>
              Explore
            </h3>
            <ul className="space-y-2 list-none p-0 m-0">
              {[
                { label: "Portfolio", href: "/portfolio" },
                { label: "Wedding Stories", href: "/weddings" },
                { label: "Services", href: "/services" },
                { label: "Packages", href: "/packages" },
                { label: "About Studio", href: "/about" },
                { label: "Enquire", href: "/enquire" },
              ].map(l => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm transition-colors"
                    style={{ color: "rgba(255,255,255,.65)", fontFamily: "var(--ff-body)" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: "var(--gold-soft)", fontFamily: "var(--ff-body)" }}>
              We Travel To
            </h3>
            <p style={{ color: "rgba(255,255,255,.65)", fontFamily: "var(--ff-body)", fontSize: ".95rem", lineHeight: 1.8 }}>
              {FOOTER_PLACEHOLDER.serviceAreas}
              <br />
              <span style={{ color: "rgba(255,255,255,.4)", fontSize: ".85em" }}>
                Available Pan-India and destination weddings
              </span>
            </p>
            <Link
              href="/enquire"
              className="inline-block mt-4 px-5 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105"
              style={{ background: "var(--saffron-deep)", color: "#fff", fontFamily: "var(--ff-body)" }}
            >
              Book Your Date
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: "rgba(232,207,143,.15)" }}
        >
          <p className="text-sm m-0" style={{ color: "rgba(255,255,255,.4)", fontFamily: "var(--ff-body)" }}>
            © {new Date().getFullYear()} Sassy Soul Creation PhotoFilms. All rights reserved.
          </p>
          <p className="text-sm m-0 flex items-center gap-1" style={{ color: "rgba(255,255,255,.4)", fontFamily: "var(--ff-body)" }}>
            Made with <Heart size={12} style={{ color: "var(--saffron)" }} /> for couples
          </p>
          <div className="flex gap-4">
            <Link href="/client/login" className="text-xs" style={{ color: "rgba(255,255,255,.3)", fontFamily: "var(--ff-body)" }}>
              Client Login
            </Link>
          </div>
        </div>
      </div>

      <ToranStrip />
    </footer>
  );
}
