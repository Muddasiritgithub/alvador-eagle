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
          DEFAULT: "#0B0E14", // dark sections background
          surface: "#12161F", // card / panel surface
          raised: "#181D29",  // elevated surface (modals, dropdowns)
          border: "#232937",
        },
        paper: {
          DEFAULT: "#FFFFFF", // light sections background
          soft: "#F6F8FB",
          line: "#E6EAF1",
        },
        night: {
          DEFAULT: "#0F1424", // headings on light surfaces
          muted: "#55607A",   // body copy on light surfaces
        },
        // Brand palette, sampled from the Alvador Eagle logo (red → orange → amber → green → blue)
        brand: {
          red: "#E8352B",    // primary accent
          orange: "#FF7A1A",
          amber: {
            DEFAULT: "#F5A623",
            soft: "#FFC94D",
            deep: "#B26B00",
          },
          green: "#1FA55B",
          blue: "#2F7FE8",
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
          "linear-gradient(120deg, #E8352B 0%, #FF7A1A 30%, #F5A623 55%, #1FA55B 78%, #2F7FE8 100%)",
        "ink-radial":
          "radial-gradient(120% 120% at 50% 0%, #171C28 0%, #0B0E14 60%)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35)",
        glow: "0 0 40px rgba(232,53,43,0.25)",
        float:
          "0 50px 100px -20px rgba(50,50,93,0.25), 0 30px 60px -30px rgba(0,0,0,0.3)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
