import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroRangoli, OrnamentSVG, ArchFrame } from "@/components/brand";
import { placeholder } from "@/lib/utils";
import { Camera, Film, Sparkles, Heart, ArrowRight, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Sassy Soul Creation PhotoFilms — Premium Wedding Photography & Cinematography",
};

export default function HomePage() {
  return (
    <>
      {/* ══════════════ HERO ══════════════ */}
      <section
        className="relative overflow-hidden"
        style={{
          padding: "72px 0 96px",
          background: "radial-gradient(60% 50% at 85% 20%, rgba(244,178,58,.28), transparent 70%), radial-gradient(50% 50% at 0% 100%, rgba(156,29,94,.1), transparent 70%), var(--ivory)",
        }}
        aria-labelledby="hero-title"
      >
        <HeroRangoli />
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Copy */}
            <div>
              <p className="eyebrow">Premium Wedding Photography &amp; Cinematography</p>
              <h1
                id="hero-title"
                style={{
                  fontFamily: "var(--ff-display)",
                  fontSize: "clamp(2.8rem, 2rem + 5vw, 5.5rem)",
                  lineHeight: 1,
                  color: "var(--magenta-deep)",
                  marginBottom: "1.2rem",
                }}
              >
                We tell your<br/>
                <span style={{ color: "var(--saffron)" }}>love story</span><br/>
                in light
              </h1>
              <p className="text-xl mb-8" style={{ color: "var(--muted)", maxWidth: "32rem", fontFamily: "var(--ff-body)" }}>
                Premium wedding photography and cinematic films that capture the emotion, colour and magic of your most beautiful day.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/enquire"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-all hover:scale-[1.02]"
                  style={{ background: "var(--saffron-deep)", boxShadow: "0 10px 24px -10px rgba(180,80,10,.7)", fontFamily: "var(--ff-body)" }}
                >
                  Book Your Date <ArrowRight size={18} />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold border-2 transition-all hover:bg-magenta hover:text-white"
                  style={{ borderColor: "var(--magenta)", color: "var(--magenta)", fontFamily: "var(--ff-body)" }}
                >
                  View Portfolio
                </Link>
              </div>
            </div>

            {/* Visual */}
            <div className="flex justify-center">
              <div className="relative" style={{ width: "min(100%, 440px)", padding: "0 0 26px 26px" }}>
                {/* Outline arch behind */}
                <span
                  className="absolute left-0 bottom-0 z-0"
                  style={{
                    top: "26px", right: "26px",
                    mask: "var(--arch-mask) center / 100% 100% no-repeat",
                    background: "linear-gradient(160deg, var(--gold), var(--saffron))",
                    borderRadius: 0,
                  }}
                >
                  <span
                    className="absolute inset-[2px]"
                    style={{ mask: "var(--arch-mask) center / 100% 100% no-repeat", background: "var(--ivory)" }}
                  />
                </span>

                <ArchFrame className="relative z-10" style={{ boxShadow: "var(--shadow-lg)" }}>
                  <Image
                    src={placeholder(1000, 1300, "Hero Photo")}
                    alt="Cinematic wedding photography by Sassy Soul Creation PhotoFilms"
                    width={1000}
                    height={1300}
                    priority
                    className="w-full h-full object-cover"
                  />
                </ArchFrame>

                {/* Stamp */}
                <div
                  className="absolute z-20 flex flex-col items-center justify-center text-center"
                  style={{
                    left: "-6px", bottom: "8px",
                    width: "128px", height: "128px",
                    borderRadius: "50%",
                    background: "var(--magenta-deep)",
                    color: "var(--gold-soft)",
                    boxShadow: "inset 0 0 0 6px var(--magenta-deep), inset 0 0 0 7.5px var(--gold), var(--shadow-md)",
                    transform: "rotate(-8deg)",
                  }}
                >
                  <span className="text-xs font-bold tracking-widest uppercase" style={{ fontFamily: "var(--ff-body)" }}>Sassy Soul</span>
                  <span style={{ fontFamily: "var(--ff-display)", fontSize: "1rem", color: "#fff", marginTop: ".2rem" }}>PhotoFilms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ SERVICES STRIP ══════════════ */}
      <section
        className="block-print-bg py-8"
        style={{ color: "#fff" }}
        aria-label="Our services at a glance"
      >
        <div className="container mx-auto px-6">
          <ol className="grid grid-cols-2 md:grid-cols-4 gap-0 list-none m-0 p-0">
            {[
              { icon: Camera, label: "Wedding Photography" },
              { icon: Film, label: "Wedding Cinematography" },
              { icon: Sparkles, label: "Pre-Wedding Shoots" },
              { icon: Heart, label: "Candid & Portraits" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center text-center p-6 border-l border-gold/20 first:border-0">
                <Icon size={24} style={{ color: "var(--gold-soft)", marginBottom: ".7rem" }} />
                <span style={{ fontFamily: "var(--ff-display)", fontSize: "1.1rem", lineHeight: 1.3 }}>{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ══════════════ FEATURED PORTFOLIO ══════════════ */}
      <section className="section" aria-labelledby="portfolio-title">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="eyebrow">Our Work</span>
            <h2
              id="portfolio-title"
              style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.1rem)", color: "var(--heading)" }}
            >
              Stories we&apos;ve told
            </h2>
            <OrnamentSVG className="mx-auto" />
            <p style={{ color: "var(--muted)", maxWidth: "520px", margin: "0 auto", fontFamily: "var(--ff-body)" }}>
              Every couple has a unique story. Here are some of our favourites.
            </p>
          </div>

          {/* Portfolio grid — will be populated from DB */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { title: "Priya & Arjun", cat: "Wedding · Mumbai", img: placeholder(800, 1000, "Wedding") },
              { title: "Sneha & Rahul", cat: "Pre-Wedding · Udaipur", img: placeholder(800, 1000, "Pre-Wedding") },
              { title: "Kavya & Dev",   cat: "Wedding · Goa", img: placeholder(800, 1000, "Wedding") },
            ].map(item => (
              <article key={item.title} className="group relative overflow-hidden rounded-[14px] cursor-pointer">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "linear-gradient(to top, rgba(79,13,48,.85) 0%, transparent 50%)" }}
                  >
                    <h3 style={{ fontFamily: "var(--ff-display)", color: "#fff", fontSize: "1.4rem", margin: "0 0 .2rem" }}>{item.title}</h3>
                    <p className="m-0 text-sm" style={{ color: "var(--gold-soft)", fontFamily: "var(--ff-body)" }}>{item.cat}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold border-2 transition-all hover:bg-magenta hover:text-white"
              style={{ borderColor: "var(--magenta)", color: "var(--magenta)", fontFamily: "var(--ff-body)" }}
            >
              View Full Portfolio <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════ ABOUT STUDIO ══════════════ */}
      <section
        className="section"
        style={{ background: "var(--ivory-2)" }}
        aria-labelledby="about-title"
      >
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
                  src={placeholder(900, 1100, "Studio")}
                  alt="Sassy Soul Creation PhotoFilms studio"
                  width={900}
                  height={1100}
                  className="w-full h-full object-cover"
                />
              </ArchFrame>
            </div>

            <div>
              <span className="eyebrow">About the Studio</span>
              <h2
                id="about-title"
                style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.1rem)", color: "var(--heading)" }}
              >
                Your story deserves to be told beautifully
              </h2>
              <OrnamentSVG />
              <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.8 }}>
                [PLACEHOLDER] Your studio story goes here. Tell your audience what makes you unique,
                your photography philosophy, and your approach to capturing the essence of Indian weddings.
              </p>
              <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.8, marginTop: "1rem" }}>
                We specialize in cinematic storytelling that captures the emotion, the laughter, the tears,
                and the joy of your most precious day — not just the moments, but the feeling.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full font-semibold border-2 transition-all hover:bg-magenta hover:text-white"
                style={{ borderColor: "var(--magenta)", color: "var(--magenta)", fontFamily: "var(--ff-body)" }}
              >
                Our Story <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ TESTIMONIALS ══════════════ */}
      <section className="section" aria-labelledby="testimonials-title">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="eyebrow">What Couples Say</span>
            <h2
              id="testimonials-title"
              style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.1rem)", color: "var(--heading)" }}
            >
              Love letters from our couples
            </h2>
            <OrnamentSVG className="mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <article
                key={i}
                className="p-7 rounded-[14px] border"
                style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-sm)" }}
              >
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={16} fill="var(--marigold)" style={{ color: "var(--marigold)" }} />
                  ))}
                </div>
                <p style={{ color: "var(--ink)", fontFamily: "var(--ff-body)", lineHeight: 1.8, marginBottom: "1.2rem" }}>
                  &ldquo;[PLACEHOLDER] Add a real client testimonial here. These will be managed from the admin dashboard once configured.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{ background: "var(--magenta-deep)", color: "var(--gold-soft)", fontFamily: "var(--ff-display)" }}
                  >
                    {String.fromCharCode(64 + i)}&amp;{String.fromCharCode(70 + i)}
                  </div>
                  <div>
                    <p className="m-0 font-semibold" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
                      [Couple Name] {i}
                    </p>
                    <p className="m-0 text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>Wedding {2024 + i}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CTA ══════════════ */}
      <section
        className="section block-print-bg"
        style={{ color: "#fff", textAlign: "center" }}
        aria-labelledby="cta-title"
      >
        <div className="container mx-auto px-6">
          <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>Ready to Begin?</span>
          <h2
            id="cta-title"
            style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.1rem)", color: "#fff", marginBottom: "1rem" }}
          >
            Let&apos;s create something beautiful together
          </h2>
          <OrnamentSVG className="mx-auto opacity-60" />
          <p className="text-lg mt-4 mb-8" style={{ color: "rgba(255,255,255,.75)", maxWidth: "480px", margin: "1rem auto 2rem", fontFamily: "var(--ff-body)" }}>
            Your wedding day deserves to be remembered in its full cinematic glory. Reach out — let&apos;s talk about your vision.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/enquire"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all hover:scale-105"
              style={{ background: "var(--saffron-deep)", boxShadow: "0 10px 24px -10px rgba(180,80,10,.8)", fontFamily: "var(--ff-body)" }}
            >
              Enquire Now <ArrowRight size={18} />
            </Link>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 transition-all hover:bg-white/10"
              style={{ borderColor: "var(--gold-soft)", color: "var(--gold-soft)", fontFamily: "var(--ff-body)" }}
            >
              View Packages
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
