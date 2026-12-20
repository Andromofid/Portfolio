/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",

  theme: {
    extend: {
      colors: {
        // Brand Orange
        primary: {
          DEFAULT: "#FF6B00",
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#FF6B00",
          600: "#EA580C",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
          950: "#431407",
        },

        // Backgrounds
        background: {
          DEFAULT: "#080808",
          secondary: "#0E0E0E",
          tertiary: "#141414",
        },

        // Cards & Components
        surface: {
          DEFAULT: "#161616",
          hover: "#1E1E1E",
          elevated: "#242424",
        },

        // Typography
        content: {
          DEFAULT: "#F5F5F5",
          secondary: "#A3A3A3",
          muted: "#737373",
        },

        // Borders
        outline: {
          DEFAULT: "#262626",
          light: "#363636",
          accent: "#FF6B0040",
        },

        // Highlights
        accent: {
          DEFAULT: "#FF8A00",
          gold: "#FFB347",
          light: "#FFD6A5",
        },
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },

      boxShadow: {
        soft: "0 10px 40px rgba(0, 0, 0, 0.25)",
        card: "0 20px 60px rgba(0, 0, 0, 0.35)",
        glow: "0 0 30px rgba(255, 107, 0, 0.20)",
        "glow-lg": "0 0 80px rgba(255, 107, 0, 0.30)",
        "glow-sm": "0 0 15px rgba(255, 107, 0, 0.15)",
        button: "0 8px 24px rgba(255, 107, 0, 0.25)",
      },

      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #FF8A00 0%, #FF5500 100%)",

        "gradient-dark": "linear-gradient(180deg, #141414 0%, #080808 100%)",

        "gradient-glow":
          "radial-gradient(ellipse at center, rgba(255,107,0,0.15) 0%, transparent 70%)",

        "gradient-card": "linear-gradient(145deg, #1A1A1A 0%, #101010 100%)",

        "gradient-text": "linear-gradient(90deg, #FFB347 0%, #FF6B00 100%)",
      },

      borderRadius: {
        card: "24px",
        button: "14px",
      },

      maxWidth: {
        container: "1280px",
        wide: "1440px",
      },

      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        glow: "glow 4s ease-in-out infinite",
        "fade-up": "fadeUp 0.7s ease-out both",
        marquee: "marquee 30s linear infinite",
      },

      keyframes: {
        float: {
          "0%, 100%": {
            transform: "translateY(0)",
          },
          "50%": {
            transform: "translateY(-12px)",
          },
        },

        glow: {
          "0%, 100%": {
            opacity: "0.4",
          },
          "50%": {
            opacity: "1",
          },
        },

        fadeUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(24px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        marquee: {
          "0%": {
            transform: "translateX(0)",
          },
          "100%": {
            transform: "translateX(-50%)",
          },
        },
      },
    },
  },

  plugins: [],
};
