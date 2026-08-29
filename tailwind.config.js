/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#050505",
          50: "#0c0c0e",
          100: "#0f0f12",
          200: "#141417",
          300: "#1a1a1e",
          400: "#232327",
        },
        crimson: {
          DEFAULT: "#ff1f3d",
          50: "#fff1f2",
          100: "#ffdde1",
          300: "#ff6b7f",
          400: "#ff3a54",
          500: "#ff1f3d",
          600: "#e00d2c",
          700: "#b80722",
          900: "#5c0611",
        },
        bone: {
          DEFAULT: "#f5f3ef",
          400: "#c9c6c0",
          500: "#a8a5a0",
        },
      },
      fontFamily: {
        display: ["'Clash Display'", "'Space Grotesk'", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        "glow-sm": "0 0 20px rgba(255, 31, 61, 0.25)",
        "glow": "0 0 40px rgba(255, 31, 61, 0.35)",
        "glow-lg": "0 0 80px rgba(255, 31, 61, 0.45)",
        "glow-white": "0 0 30px rgba(245, 243, 239, 0.15)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(2deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: 0.4, transform: "scale(1)" },
          "50%": { opacity: 0.8, transform: "scale(1.05)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
