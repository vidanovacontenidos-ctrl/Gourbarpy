import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FAF7F2",
          100: "#F5EFE6",
          200: "#EDE4D6",
        },
        charcoal: {
          DEFAULT: "#1C1917",
          800: "#292524",
          700: "#44403C",
          500: "#78716C",
        },
        // Naranja del logo oficial de GourBar (#FC7800) y sus variantes
        terracota: {
          DEFAULT: "#E2690A",
          light: "#FF8A1F",
          dark: "#B4500A",
        },
        olive: {
          DEFAULT: "#3F6212",
          light: "#65A30D",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(28, 25, 23, 0.18)",
        lift: "0 24px 60px -20px rgba(28, 25, 23, 0.35)",
      },
      keyframes: {
        "slow-spin": { to: { transform: "rotate(360deg)" } },
        smoke: {
          "0%": { transform: "translate3d(0,0,0) scale(1)", opacity: "0.35" },
          "50%": { transform: "translate3d(4%,-6%,0) scale(1.15)", opacity: "0.55" },
          "100%": { transform: "translate3d(0,0,0) scale(1)", opacity: "0.35" },
        },
        glow: {
          "0%,100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        "slow-spin": "slow-spin 40s linear infinite",
        smoke: "smoke 14s ease-in-out infinite",
        glow: "glow 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
