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
        brand: {
          50: "#F0F4FF",
          100: "#DCE4FF",
          200: "#B9C9FF",
          300: "#9CB9FF",
          400: "#7592FF",
          500: "#465FFF",
          600: "#3641F5",
          700: "#2E38D0",
          800: "#232D9F",
          900: "#1A247A",
          950: "#10153B",
        },
        primary: {
          DEFAULT: "#465FFF",
          light: "#9CB9FF",
          dark: "#3641F5",
        },
        secondary: {
          DEFAULT: "#9CB9FF",
          light: "#DCE4FF",
          dark: "#7592FF",
        },
        background: {
          DEFAULT: '#F9FAFB',
          paper: "#FFFFFF",
        },
        text: {
          primary: '#101828',
          secondary: '#667085',
          disabled: '#98A2B3',
        },
        success: '#12B76A',
        error: '#F04438',
        warning: '#F79009',
        info: '#1570EF',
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