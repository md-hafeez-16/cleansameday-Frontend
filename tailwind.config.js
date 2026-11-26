/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        primary: "#2f2d78", // brand navy (logo)
        secondary: "#f6881f", // brand orange (logo) — used for the main call to action
        surface: "#F6F7F9", // alternate section background
        ink: "#14142B", // headings / body text
        line: "#E4E6EB", // borders
      },
      fontFamily: {
        // `font-marcellus` kept as an alias so any legacy class still resolves.
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        marcellus: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 20, 43, 0.06), 0 1px 3px rgba(20, 20, 43, 0.04)",
        raised: "0 12px 32px -12px rgba(20, 20, 43, 0.18)",
      },
      maxWidth: {
        site: "76rem",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(-6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
        "hero-in": {
          "0%": { opacity: "0", transform: "translate3d(0,24px,0)" },
          "100%": { opacity: "1", transform: "translate3d(0,0,0)" },
        },
        "zoom-out": {
          "0%": { transform: "scale(1.12)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "fade-in": "fade-in .2s ease-out both",
        marquee: "marquee 45s linear infinite",
        "marquee-slow": "marquee 70s linear infinite",
        "hero-in": "hero-in .9s cubic-bezier(.2,.7,.2,1) both",
        "zoom-out": "zoom-out 1.6s cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },

  plugins: [],
};
