import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        navy: {
          50: "#EEF3FB",
          100: "#D6E1F5",
          200: "#AEC3EB",
          300: "#7EA0DE",
          400: "#4A78CE",
          500: "#1E52B8",
          600: "#0B3D91", // primary
          700: "#093073",
          800: "#07245A",
          900: "#051A42",
          950: "#030F27",
        },
        mint: {
          50: "#ECFDF6",
          100: "#D1FAE9",
          200: "#A7F3D6",
          300: "#6EE7BF",
          400: "#34D3A2",
          500: "#10B981", // secondary
          600: "#0C9A6B",
          700: "#0A7D57",
          800: "#086345",
          900: "#075139",
        },
        surface: {
          light: "#FFFFFF",
          muted: "#F6F8FB",
          dark: "#050B18",
          darkmuted: "#0A1428",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 40px -8px rgba(11,61,145,0.14)",
        card: "0 1px 2px rgba(5,26,66,0.04), 0 8px 24px -8px rgba(5,26,66,0.10)",
        glow: "0 0 0 1px rgba(16,185,129,0.15), 0 8px 30px -4px rgba(16,185,129,0.25)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(11,61,145,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,61,145,0.06) 1px, transparent 1px)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scanline: {
          "0%, 100%": { transform: "translateY(0%)" },
          "50%": { transform: "translateY(1200%)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0px) rotate(var(--tilt,0deg))" },
          "50%": { transform: "translateY(-14px) rotate(var(--tilt,0deg))" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        scanline: "scanline 3.2s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};
export default config;
