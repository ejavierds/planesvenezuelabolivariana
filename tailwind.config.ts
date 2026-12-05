import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        canvas: {
          light: "#F8FAFC",
          dark: "#0B1120",
        },
        slateInk: {
          primary: "#0F172A",
          secondary: "#475569",
        },
        plan7t: {
          DEFAULT: "#9F1239",
          soft: "#FFF1F2",
          border: "#FECDD3",
          dark: "#FB7185",
        },
        renace: {
          DEFAULT: "#0369A1",
          soft: "#F0F9FF",
          border: "#BAE6FD",
          dark: "#38BDF8",
        },
        synergy: {
          DEFAULT: "#047857",
          soft: "#ECFDF5",
          border: "#A7F3D0",
          dark: "#34D399",
        },
        amberAlert: {
          DEFAULT: "#B45309",
          soft: "#FFFBEB",
          border: "#FDE68A",
          dark: "#FBBF24",
        },
      },
      boxShadow: {
        glass: "0 8px 32px rgba(15, 23, 42, 0.06)",
        "glass-dark": "0 8px 32px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
