// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "Outfit", "system-ui", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      colors: {
        primary: {
          DEFAULT: "#00C853",
          light: "#5EFC82",
          dark: "#009624",
        },
        secondary: {
          DEFAULT: "#00B8D4",
          light: "#62EBFF",
          dark: "#0088A3",
        },
        background: {
          DEFAULT: "#F0F4F8",
          paper: "#FFFFFF",
        },
        text: {
          primary: "#1E293B",
          secondary: "#64748B",
          disabled: "#94A3B8",
        },
        success: "#00C853",
        error: "#F43F5E",
        warning: "#F59E0B",
        info: "#00B8D4",
      },
      borderRadius: {
        DEFAULT: "16px",
        lg: "20px",
        xl: "24px",
      },
      boxShadow: {
        card: "0 2px 12px rgba(0,0,0,0.06)",
        hover: "0 8px 28px rgba(0,0,0,0.10)",
        glow: "0 4px 20px rgba(0,200,83,0.35)",
        glowHover: "0 8px 28px rgba(0,200,83,0.45)",
      },
      animation: {
        "fade-up": "fadeUp 0.4s ease-out forwards",
        "float": "float 3s ease-in-out infinite",
        "pulse-slow": "pulseSlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.15", transform: "scale(1)" },
          "50%": { opacity: "0.25", transform: "scale(1.08)" },
        },
      },
    },
  },
  plugins: [],
};