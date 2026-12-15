import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: { 50: "#fbf1f2", 100: "#f5dfe1", 200: "#e8b8bd", 300: "#d4848d", 400: "#b5505d", 500: "#962f3d", 600: "#7d1f2e", 700: "#6a1825", 800: "#55121d", 900: "#3e0c14", 950: "#260509" },
        gold: { 50: "#fdf8ea", 100: "#f9edc8", 200: "#f2d98e", 300: "#e8c056", 400: "#dba932", 500: "#c8901f", 600: "#a87018", 700: "#855317", 800: "#6d4319", 900: "#5b3819" },
        cream: { 50: "#fffdf8", 100: "#fdf8ee", 200: "#f8efdc", 300: "#f1e2c4", 400: "#e7d0a3" },
        marigold: { 400: "#fb9b2a", 500: "#f2810c", 600: "#d76507" },
        rani: { 400: "#ec4f8c", 500: "#d92f73", 600: "#b81d5c" },
        leaf: { 500: "#1f7a52", 600: "#17633f", 700: "#124e33" },
        ink: "#2a1418",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        deva: ["var(--font-deva)", "var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(85, 18, 29, 0.18)",
        lift: "0 24px 60px -20px rgba(85, 18, 29, 0.35)",
        gold: "0 0 0 1px rgba(200, 144, 31, 0.35), 0 12px 30px -12px rgba(200, 144, 31, 0.45)",
      },
      keyframes: {
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        sway: { "0%,100%": { transform: "rotate(-4deg)" }, "50%": { transform: "rotate(4deg)" } },
        flicker: { "0%,100%": { transform: "scaleY(1)", opacity: "1" }, "50%": { transform: "scaleY(0.9) translateY(1px)", opacity: "0.85" } },
        pulsering: { "0%": { transform: "scale(1)", opacity: "0.6" }, "100%": { transform: "scale(1.8)", opacity: "0" } },
      },
      animation: {
        "spin-slow": "spin-slow 60s linear infinite",
        "spin-slower": "spin-slow 120s linear infinite",
        shimmer: "shimmer 3s linear infinite",
        sway: "sway 4s ease-in-out infinite",
        flicker: "flicker 1.6s ease-in-out infinite",
        pulsering: "pulsering 2s cubic-bezier(0,0,.2,1) infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
