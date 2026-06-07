import type { Config } from "tailwindcss";

/**
 * Sistema de diseño AECODE — derivado de DESIGN.md (dark-first).
 * Navy profundo + índigo/violeta como marca, verde para comunidad,
 * y una capa de cian "tech/IA" añadida para AECODE 2.0.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ae: {
          bg: "#0E1121",
          "bg-deep": "#0D0F1F",
          "bg-abyss": "#080B16",
          surface: "#13172F",
          "surface-raised": "#1B1E3C",
          "surface-soft": "#222341",
          border: "#7C7EDF",
          "border-muted": "#0C0F29",
          text: "#EEF3F8",
          muted: "#A2B4CB",
          soft: "#8C97DC",
          primary: "#4A3AC1",
          "primary-hover": "#4646B5",
          lavender: "#A6A7FF",
          blue: "#4465EE",
          violet: "#6D70F9",
          purple: "#6D12E3",
          cyan: "#18C8FF",
          "cyan-bright": "#35E6F7",
          green: "#17B14E",
          danger: "#E26A62",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        label: ["var(--font-barlow)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        ae: "12px",
        "ae-lg": "16px",
        "ae-xl": "24px",
        "ae-2xl": "32px",
      },
      maxWidth: {
        container: "1320px",
        content: "1180px",
      },
      boxShadow: {
        card: "0 18px 50px rgba(0,0,0,0.32)",
        glow: "0 0 24px rgba(84,80,217,0.55)",
        "glow-cyan": "0 0 32px rgba(24,200,255,0.35)",
        "glow-green": "0 12px 28px rgba(25,195,86,0.24)",
      },
      backgroundImage: {
        "ae-primary": "linear-gradient(90deg, #4465EE, #6D12E3)",
        "ae-brand": "linear-gradient(90deg, #0B8CCD, #6A1FDF 50%, #0B8CCD)",
        "ae-success": "linear-gradient(90deg, #19C356, #493AC1)",
        "ae-tech": "linear-gradient(120deg, #18C8FF, #4465EE 45%, #6D12E3)",
        "grid-faint":
          "linear-gradient(rgba(124,126,223,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,126,223,0.06) 1px, transparent 1px)",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%,100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 26s linear infinite",
        "spin-slower": "spin-slow 44s linear infinite reverse",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
