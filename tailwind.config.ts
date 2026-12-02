import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0E14", // primary background
          surface: "#12161F", // card / panel surface
          raised: "#181D29",  // elevated surface (modals, dropdowns)
          border: "#232937",
        },
        gold: {
          DEFAULT: "#C9A24B", // Alvador Eagle signature accent
          soft: "#E4C883",
          deep: "#8F7233",
        },
        signal: {
          blue: "#5B8CFF",   // tech / AI accent
          violet: "#7C6CFF",
          teal: "#33D6C0",
        },
        text: {
          primary: "#EDEFF3",
          muted: "#8A93A6",
          faint: "#525A6B",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "arc-gradient":
          "linear-gradient(120deg, #7C6CFF 0%, #5B8CFF 35%, #33D6C0 65%, #C9A24B 100%)",
        "ink-radial":
          "radial-gradient(120% 120% at 50% 0%, #171C28 0%, #0B0E14 60%)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35)",
        glow: "0 0 40px rgba(201,162,75,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
