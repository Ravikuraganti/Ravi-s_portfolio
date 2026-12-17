import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      colors: {
        obsidian: {
          DEFAULT: "#05080D",
          950: "#070B12",
          900: "#0B111A",
          850: "#0F1724",
          800: "#141E2E",
        },
        accent: {
          blue: "#3B82F6",
          cyan: "#22D3EE",
          green: "#34D399",
        },
      },
      boxShadow: {
        card: "0 12px 32px -12px rgba(0, 0, 0, 0.65)",
        "card-hover": "0 20px 44px -14px rgba(3, 7, 18, 0.85), 0 0 24px -8px rgba(34, 211, 238, 0.16)",
        "btn-blue": "0 8px 24px -6px rgba(59, 130, 246, 0.45)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
