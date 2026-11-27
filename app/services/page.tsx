import type { Metadata } from "next";
import Link from "next/link";
import { OrnamentSVG } from "@/components/brand";
import { Camera, Film, Sparkles, Heart, Sun, Aperture, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description: "Wedding photography, cinematography, candid coverage, and pre-wedding shoots by Sassy Soul Creation PhotoFilms.",
};

const SERVICES = [
  {
    title: "Wedding Photography",
    description: "Complete coverage of every ritual, candid emotion, and family portrait — crafted with warmth and timeless colour.",
    highlights: ["Full-day multi-camera coverage", "Candid & traditional blend", "Curated high-resolution gallery"],
    Icon: Camera,
  },
  {
    title: "Wedding Cinematography",
    description: "Story-driven wedding films with rich colour grading, natural audio, and emotional pacing that lets you relive the day.",
    highlights: ["Cinematic highlight film", "Full ceremony documentary edit", "4K delivery & licensed music"],
    Icon: Film,
  },
  {
    title: "Pre-Wedding Photography",
    description: "Relaxed, editorial couple sessions in locations that feel personal to your story before the wedding celebrations begin.",
    highlights: ["Concept & location styling", "Half-day or full-day sessions", "Save-the-date ready portraits"],
    Icon: Heart,
  },
  {
    title: "Haldi, Mehendi & Sangeet",
    description: "Vibrant coverage of pre-wedding festivities — capturing colour, choreography, laughter, and intimate family moments.",
    highlights: ["Dedicated event photographers", "Dynamic low-light sangeet capture", "Same-week teaser selects"],
    Icon: Sparkles,
  },
  {
    title: "Candid Photography",
    description: "Unscripted, documentary-style storytelling focused on genuine expressions, stolen glances, and fleeting emotions.",
    highlights: ["Unobtrusive presence", "Natural light & editorial framing", "Storytelling sequence"],
    Icon: Aperture,
  },
  {
    title: "Engagement & Reception",
    description: "Elegant coverage for ring ceremonies, cocktail evenings, and grand receptions with crisp portraiture and event flow.",
    highlights: ["Couple & family portraits", "Stage & decor documentation", "Fast turnaround highlights"],
    Icon: Sun,
  },
];

export default function ServicesPage() {
  return (
    <>
      <section style={{ background: "var(--ivory-2)", padding: "80px 0 60px", borderBottom: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6 text-center">
          <span className="eyebrow">What We Do</span>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.4rem, 2rem + 3vw, 4rem)", color: "var(--heading)" }}>
            Photography &amp; Films<br />Crafted With Soul
          </h1>
          <OrnamentSVG className="mx-auto" />
          <p style={{ color: "var(--muted)", maxWidth: "560px", margin: "0 auto", fontFamily: "var(--ff-body)" }}>
            From intimate haldi mornings to grand pheras and cinematic wedding films, every celebration is documented with care.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(({ title, description, highlights, Icon }) => (
              <div
                key={title}
                className="rounded-[14px] p-7 border flex flex-col justify-between transition-all hover:-translate-y-1"
                style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-sm)" }}
              >
                <div>
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-5"
                    style={{ background: "var(--ivory-2)", border: "1px solid var(--line)" }}
                  >
                    <Icon size={22} style={{ color: "var(--saffron-deep)" }} />
                  </div>
                  <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.45rem", color: "var(--heading)", marginBottom: "0.75rem" }}>
                    {title}
                  </h2>
                  <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", fontSize: "0.95rem", lineHeight: 1.7 }}>
                    {description}
                  </p>
                  <ul className="mt-4 space-y-2 list-none p-0">
                    {highlights.map((h) => (
                      <li key={h} className="text-sm flex items-center gap-2" style={{ color: "var(--ink)", fontFamily: "var(--ff-body)" }}>
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--saffron-deep)" }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/enquire"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold"
                  style={{ color: "var(--magenta-deep)", fontFamily: "var(--ff-body)" }}
                >
                  Enquire for this service <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--ivory-2)", padding: "64px 0", borderTop: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6 text-center">
          <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "2rem", color: "var(--heading)", marginBottom: "0.75rem" }}>
            Planning a multi-day Indian wedding?
          </h2>
          <p style={{ color: "var(--muted)", maxWidth: "500px", margin: "0 auto 1.5rem", fontFamily: "var(--ff-body)" }}>
            We tailor custom photography and cinematography teams to match your events, venues, and timeline.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/packages"
              className="px-6 py-3 rounded-full text-sm font-semibold border-2"
              style={{ borderColor: "var(--magenta-deep)", color: "var(--magenta-deep)", fontFamily: "var(--ff-body)" }}
            >
              View Packages
            </Link>
            <Link
              href="/enquire"
              className="px-7 py-3 rounded-full text-sm font-semibold text-white"
              style={{ background: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
            >
              Check Date Availability
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
