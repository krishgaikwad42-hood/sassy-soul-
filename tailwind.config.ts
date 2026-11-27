import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ─── Saffron Design Tokens ────────────────────────────────────
      colors: {
        ivory:        { DEFAULT: "#fff8ee", 2: "#fbeedb", 3: "#f5e2c6" },
        card:         "#fffdf8",
        saffron:      { DEFAULT: "#e2791b", deep: "#b4500a" },
        marigold:     "#f4b23a",
        magenta:      { DEFAULT: "#9c1d5e", deep: "#6e1242" },
        emerald:      { DEFAULT: "#0e6b53", deep: "#0a4a3b" },
        gold:         { DEFAULT: "#c49a3c", soft: "#e8cf8f" },
        ink:          "#2b1420",
        heading:      "#4f0d30",
        muted:        "#6b5260",
        line:         "#ead6b8",
        night:        "#24101b",
      },
      fontFamily: {
        display: ["var(--font-rozha)", "Georgia", "Times New Roman", "serif"],
        body:    ["var(--font-mukta)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      borderRadius: {
        brand: "14px",
      },
      boxShadow: {
        sm:  "0 2px 10px rgba(79,13,48,.06)",
        md:  "0 18px 40px -18px rgba(79,13,48,.28)",
        lg:  "0 34px 70px -30px rgba(79,13,48,.45)",
        btn: "0 10px 24px -10px rgba(180,80,10,.7)",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(.22,.61,.36,1)",
      },
      maxWidth: {
        container: "1200px",
      },
      animation: {
        spin: "spin 140s linear infinite",
        "fade-up": "fadeUp .8s cubic-bezier(.22,.61,.36,1) forwards",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "none" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
