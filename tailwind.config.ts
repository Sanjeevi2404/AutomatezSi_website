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
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      colors: {
        obsidian: {
          950: "#07040F",
          900: "#0D091A",
          850: "#141024",
          800: "#1C1538",
        },
        violetBrand: {
          primary: "#8B5CF6",
          vivid: "#7A39EB",
          royal: "#9333EA",
          orchid: "#C084FC",
          glow: "#EE6FFA",
          lavender: "#C4B5FD",
        },
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "aurora-drift": "auroraDrift 16s ease-in-out infinite alternate",
        "aurora-drift-rev": "auroraDriftRev 20s ease-in-out infinite alternate",
        "marquee-scroll": "marqueeScroll 30s linear infinite",
        "beam-spin": "beamSpin 4s linear infinite",
        "pulse-ring": "pulseRing 2.6s cubic-bezier(0.24, 0, 0.38, 1) infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        auroraDrift: {
          "0%": { transform: "translate(0%, 0%) scale(1)" },
          "50%": { transform: "translate(6%, -5%) scale(1.1)" },
          "100%": { transform: "translate(-4%, 6%) scale(0.95)" },
        },
        auroraDriftRev: {
          "0%": { transform: "translate(0%, 0%) scale(1.05)" },
          "50%": { transform: "translate(-7%, 5%) scale(0.92)" },
          "100%": { transform: "translate(5%, -6%) scale(1.1)" },
        },
        marqueeScroll: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        beamSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.85)", opacity: "0.75" },
          "100%": { transform: "scale(1.65)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
