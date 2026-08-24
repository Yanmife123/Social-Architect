import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0D",
        "ink-2": "#16151A",
        "ink-3": "#1F1E24",
        amber: "#F5A623",
        "amber-dark": "#402B04",
        paper: "#F7F5F1",
        muted: "#9C9A94",
        line: "rgba(247,245,241,0.1)",
      },
      fontFamily: {
        display: ["var(--font-baloo)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        xl2: "20px",
      },
    },
  },
  plugins: [],
};

export default config;
