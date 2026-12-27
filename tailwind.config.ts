import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette (see docs/HANDOFF.md for rationale)
        wine: "#4A1025",
        burgundy: "#64152F",
        oxblood: "#32101E",
        charcoal: "#171719",
        "dark-grey": "#252528",
        "mid-grey": "#77777D",
        "light-grey": "#D5D3D4",
        "off-white": "#F2EFF0",
      },
      fontFamily: {
        display: ["var(--font-display)", "Syne", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid display scale (clamp-based)
        "display-sm": ["clamp(2.5rem, 8vw, 4rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(3.5rem, 12vw, 7rem)", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(4.5rem, 18vw, 12rem)", { lineHeight: "0.85", letterSpacing: "-0.04em" }],
        "statement": ["clamp(1.5rem, 4vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
      },
      letterSpacing: {
        tightest: "-0.05em",
      },
      maxWidth: {
        content: "84rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-quint": "cubic-bezier(0.83, 0, 0.17, 1)",
      },
      keyframes: {
        "glitch-shift": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "20%": { transform: "translate(-2px, 1px)" },
          "40%": { transform: "translate(2px, -1px)" },
          "60%": { transform: "translate(-1px, -1px)" },
          "80%": { transform: "translate(1px, 1px)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "glitch-shift": "glitch-shift 0.4s steps(2) 1",
        "marquee": "marquee 28s linear infinite",
        "fade-up": "fade-up 0.6s var(--ease-out-expo, cubic-bezier(0.16,1,0.3,1)) both",
      },
    },
  },
  plugins: [],
};

export default config;
