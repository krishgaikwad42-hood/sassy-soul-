import type { Metadata } from "next";
import Link from "next/link";
import { OrnamentSVG } from "@/components/brand";
import { Check, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Packages",
  description: "Wedding photography and cinematography packages by Sassy Soul Creation PhotoFilms.",
};

// Default packages shown when database is not yet configured
const DEFAULT_PACKAGES = [
  {
    id: "photography",
    name: "Wedding Photography",
    price: "[Contact for pricing]",
    description: "Complete wedding photography coverage — candid moments, traditional rituals, portraits and details.",
    features: [
      "Full day coverage",
      "Pre-wedding consultation",
      "Edited digital gallery",
      "Online delivery",
      "Print-ready files",
    ],
    featured: false,
  },
  {
    id: "cinematography",
    name: "Wedding Cinematography",
    price: "[Contact for pricing]",
    description: "Cinematic wedding films that capture the emotion and essence of your day for a lifetime.",
    features: [
      "Full day video coverage",
      "Cinematic highlight film",
      "Full ceremony edit",
      "Colour graded footage",
      "Online delivery",
    ],
    featured: true,
  },
  {
    id: "complete",
    name: "Complete Wedding Package",
    price: "[Contact for pricing]",
    description: "The full Sassy Soul experience — photography and cinematography combined.",
    features: [
      "Photography + Cinematography",
      "Full day dual-team coverage",
      "Edited photo gallery",
      "Cinematic highlight film",
      "Full ceremony edit",
      "Pre-wedding shoot included",
    ],
    featured: false,
  },
  {
    id: "prewedding",
    name: "Pre-Wedding Photography",
    price: "[Contact for pricing]",
    description: "Tell the story of your love before the big day — creative couple portraits.",
    features: [
      "Half-day session",
      "Location of your choice",
      "Multiple outfit options",
      "Edited digital gallery",
      "Print-ready files",
    ],
    featured: false,
  },
];

export default function PackagesPage() {
  return (
    <>
      {/* Page hero */}
      <section
        style={{ background: "var(--ivory-2)", padding: "80px 0 60px", borderBottom: "1px solid var(--line)" }}
      >
        <div className="container mx-auto px-6 text-center">
          <span className="eyebrow">Packages &amp; Pricing</span>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.4rem, 2rem + 3vw, 4rem)", color: "var(--heading)" }}>
            Find the right package<br/>for your wedding
          </h1>
          <OrnamentSVG className="mx-auto" />
          <p style={{ color: "var(--muted)", maxWidth: "520px", margin: "0 auto", fontFamily: "var(--ff-body)" }}>
            Every wedding is unique. These are our starting packages — reach out for a custom quote tailored to your vision.
          </p>
        </div>
      </section>

      {/* Packages grid */}
      <section className="section" aria-label="Wedding packages">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEFAULT_PACKAGES.map(pkg => (
              <article
                key={pkg.id}
                className="relative rounded-[14px] border overflow-hidden flex flex-col"
                style={{
                  background: pkg.featured ? "var(--magenta-deep)" : "var(--card)",
                  borderColor: pkg.featured ? "var(--magenta-deep)" : "var(--line)",
                  boxShadow: pkg.featured ? "var(--shadow-lg)" : "var(--shadow-sm)",
                  color: pkg.featured ? "#fff" : "var(--ink)",
                }}
              >
                {pkg.featured && (
                  <div
                    className="absolute top-0 left-0 right-0 py-1 text-center text-xs font-bold tracking-widest uppercase"
                    style={{ background: "var(--saffron-deep)", color: "#fff", fontFamily: "var(--ff-body)" }}
                  >
                    Most Popular
                  </div>
                )}
                <div className="p-7 pt-10 flex flex-col flex-1">
                  <h2
                    style={{
                      fontFamily: "var(--ff-display)",
                      fontSize: "1.4rem",
                      color: pkg.featured ? "var(--gold-soft)" : "var(--heading)",
                      marginBottom: ".5rem",
                    }}
                  >
                    {pkg.name}
                  </h2>
                  <p
                    className="text-2xl font-bold mb-3"
                    style={{ fontFamily: "var(--ff-display)", color: pkg.featured ? "#fff" : "var(--magenta)" }}
                  >
                    {pkg.price}
                  </p>
                  <p
                    className="text-sm mb-6"
                    style={{ color: pkg.featured ? "rgba(255,255,255,.75)" : "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.7 }}
                  >
                    {pkg.description}
                  </p>
                  <ul className="list-none p-0 m-0 mb-8 space-y-2 flex-1">
                    {pkg.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm" style={{ fontFamily: "var(--ff-body)" }}>
                        <Check
                          size={16}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: pkg.featured ? "var(--marigold)" : "var(--emerald)" }}
                        />
                        <span style={{ color: pkg.featured ? "rgba(255,255,255,.85)" : "var(--muted)" }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/enquire"
                    className="block text-center py-3 rounded-full font-semibold transition-all hover:scale-[1.02]"
                    style={{
                      background: pkg.featured ? "var(--saffron-deep)" : "transparent",
                      color: pkg.featured ? "#fff" : "var(--magenta)",
                      border: pkg.featured ? "none" : "2px solid var(--magenta)",
                      fontFamily: "var(--ff-body)",
                    }}
                  >
                    Enquire About This
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Note */}
          <div className="text-center mt-12">
            <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
              All packages can be customised. Prices vary based on wedding location, duration and requirements.
            </p>
            <Link
              href="/enquire"
              className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-full font-semibold transition-all hover:scale-105"
              style={{ background: "var(--saffron-deep)", color: "#fff", boxShadow: "0 10px 24px -10px rgba(180,80,10,.7)", fontFamily: "var(--ff-body)" }}
            >
              Request Custom Quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
