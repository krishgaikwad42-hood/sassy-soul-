import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OrnamentSVG, ArchFrame } from "@/components/brand";
import { placeholder } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Sassy Soul Creation PhotoFilms — our story, philosophy, and approach to wedding photography and cinematography.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section
        style={{ background: "var(--ivory-2)", padding: "80px 0 60px", borderBottom: "1px solid var(--line)" }}
        aria-label="About page header"
      >
        <div className="container mx-auto px-6 text-center">
          <span className="eyebrow">About the Studio</span>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.4rem, 2rem + 3vw, 4rem)", color: "var(--heading)" }}>
            Your story deserves<br/>to be told beautifully
          </h1>
          <OrnamentSVG className="mx-auto" />
        </div>
      </section>

      {/* Story section */}
      <section className="section" aria-labelledby="story-title">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative max-w-sm mx-auto lg:mx-0 pb-10 pl-6">
              <span
                className="absolute left-0 bottom-0 z-0"
                style={{
                  top: "26px", right: "26px",
                  mask: "var(--arch-mask) center / 100% 100% no-repeat",
                  background: "var(--ivory-3)",
                }}
              />
              <ArchFrame className="relative z-10" style={{ boxShadow: "var(--shadow-lg)" }}>
                <Image
                  src={placeholder(900, 1100, "About")}
                  alt="Sassy Soul Creation PhotoFilms"
                  width={900}
                  height={1100}
                  className="w-full h-full object-cover"
                />
              </ArchFrame>
            </div>
            <div>
              <span className="eyebrow">Our Story</span>
              <h2 id="story-title" style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(1.8rem, 1.3rem + 2vw, 2.8rem)", color: "var(--heading)" }}>
                [PLACEHOLDER] Studio name and founding story
              </h2>
              <OrnamentSVG />
              <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.8 }}>
                [PLACEHOLDER] Your studio founding story goes here. Tell your audience about how you started,
                what drives your passion for wedding photography, and what makes Sassy Soul Creation PhotoFilms unique.
              </p>
              <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.8, marginTop: "1rem" }}>
                [PLACEHOLDER] Continue your story — the journey, the vision, the team, the values that shape every frame you capture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section
        className="section"
        style={{ background: "var(--ivory-2)" }}
        aria-labelledby="philosophy-title"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="eyebrow">Our Philosophy</span>
            <h2 id="philosophy-title" style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(1.8rem, 1.3rem + 2vw, 2.8rem)", color: "var(--heading)" }}>
              How we see the world
            </h2>
            <OrnamentSVG className="mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Photography Approach",
                body: "[PLACEHOLDER] Describe your photography style — candid, traditional, editorial. How do you capture authentic moments?",
              },
              {
                title: "Cinematography Approach",
                body: "[PLACEHOLDER] Describe your film-making style — cinematic, documentary, storytelling. What makes your wedding films unique?",
              },
              {
                title: "Why Choose Us",
                body: "[PLACEHOLDER] What sets Sassy Soul Creation PhotoFilms apart? Experience, equipment, artistic vision, client relationships?",
              },
            ].map(item => (
              <div
                key={item.title}
                className="p-7 rounded-[14px] border"
                style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-sm)" }}
              >
                <div className="w-10 h-1 rounded mb-4" style={{ background: "var(--saffron)" }} />
                <h3 style={{ fontFamily: "var(--ff-display)", fontSize: "1.3rem", color: "var(--heading)", marginBottom: ".8rem" }}>
                  {item.title}
                </h3>
                <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.8, margin: 0 }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section text-center" aria-label="Contact call to action">
        <div className="container mx-auto px-6">
          <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(1.8rem, 1.3rem + 2vw, 2.8rem)", color: "var(--heading)" }}>
            Ready to work together?
          </h2>
          <OrnamentSVG className="mx-auto" />
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", maxWidth: "480px", margin: "0 auto 2rem" }}>
            We&apos;d love to hear about your wedding and see how we can tell your story.
          </p>
          <Link
            href="/enquire"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all hover:scale-105"
            style={{ background: "var(--saffron-deep)", boxShadow: "0 10px 24px -10px rgba(180,80,10,.7)", fontFamily: "var(--ff-body)" }}
          >
            Get in Touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
