import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: "#17243A",
          deep: "#101A2B",
          soft: "#21324E",
          muted: "#2D4161",
        },
        champagne: {
          DEFAULT: "#C6A46A",
          light: "#DBC191",
          dark: "#A98449",
          pale: "#E8D8BA",
        },
        ivory: {
          DEFAULT: "#F8F4EC",
          warm: "#F3EDE2",
          pure: "#FCFBF7",
        },
        beige: {
          DEFAULT: "#D8CBB8",
          light: "#E9DFD0",
          dark: "#C0B098",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 24px 60px -15px rgba(23, 36, 58, 0.16)",
        "luxury-lg": "0 35px 80px -20px rgba(16, 26, 43, 0.28)",
        gold: "0 12px 32px -10px rgba(198, 164, 106, 0.45)",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #DBC191 0%, #C6A46A 50%, #A98449 100%)",
        "midnight-radial":
          "radial-gradient(ellipse at top, #21324E 0%, #17243A 55%, #101A2B 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
