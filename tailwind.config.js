/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9ecff",
          200: "#bcdcff",
          300: "#8ec6ff",
          400: "#59a5ff",
          500: "#2f80ff",
          600: "#1a5ff5",
          700: "#154ae1",
          800: "#183db6",
          900: "#19388f",
        },
        ink: {
          950: "#04050a",
          900: "#070912",
          800: "#0d1120",
          700: "#151a2e",
          600: "#1e2540",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(47,128,255,0.55)",
        "glow-lg": "0 0 120px -20px rgba(47,128,255,0.65)",
        card: "0 30px 80px -40px rgba(0,0,0,0.85)",
        "inner-top": "inset 0 1px 0 0 rgba(255,255,255,0.08)",
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 50% 0%, rgba(47,128,255,0.18), transparent 60%)",
        "aurora":
          "radial-gradient(60% 60% at 20% 20%, rgba(47,128,255,0.25), transparent 60%), radial-gradient(50% 50% at 80% 30%, rgba(89,165,255,0.18), transparent 60%), radial-gradient(60% 60% at 50% 90%, rgba(21,74,225,0.2), transparent 60%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        "aurora-shift": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(-3%, 2%, 0) scale(1.05)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
        "aurora-shift": "aurora-shift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
