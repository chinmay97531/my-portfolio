import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ground: "#0A0C0E",
        surface: "#101317",
        ink: "#EDE7DC",
        muted: "#9EA5A8",
        amber: "#E8913C",
        teal: "#2E6B72",
        line: "rgba(237, 231, 220, 0.13)",
        base: {
          50: "#F7F8FA",
          100: "#EEF0F4",
          200: "#E2E5EC",
          300: "#C5CAD6",
          500: "#6B7280",
          700: "#374151",
          800: "#1F2937",
          900: "#0F172A",
          950: "#020617",
        },
        accent: {
          DEFAULT: "#E8913C",
          soft: "#F0B06A",
          deep: "#2E6B72",
        },
      },
      fontFamily: {
        sans: ["var(--font-sora)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0, 0, 0, 0.24), 0 12px 32px rgba(0, 0, 0, 0.28)",
        lift: "0 18px 50px rgba(0, 0, 0, 0.38)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        "live-pan": {
          "0%": { transform: "scale(1.06) translate(0%, 0%)" },
          "50%": { transform: "scale(1.12) translate(-1.5%, -1%)" },
          "100%": { transform: "scale(1.06) translate(0%, 0%)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
        "marquee-reverse":
          "marquee-reverse var(--marquee-duration, 40s) linear infinite",
        "live-pan": "live-pan 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
