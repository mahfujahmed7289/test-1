/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vu: {
          navy: {
            50: "#f0f5fa",
            100: "#e1ecf6",
            200: "#c3daf0",
            300: "#95bfe6",
            400: "#5e9cd9",
            500: "#367ccb",
            600: "#2461b0",
            700: "#1e4d8e",
            800: "#1c4275",
            900: "#003366", // Official VU Royal Navy
            950: "#0a192f",
          },
          emerald: {
            500: "#10b981",
            600: "#059669",
            700: "#047857",
          },
          gold: {
            400: "#fbbf24",
            500: "#f59e0b",
            600: "#d97706",
          },
          crimson: {
            500: "#ef4444",
            600: "#dc2626",
          }
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "vu-gradient": "linear-gradient(135deg, #003366 0%, #0a192f 100%)",
        "vu-card-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
        "vu-glow": "radial-gradient(circle at 50% 0%, rgba(54, 124, 203, 0.25) 0%, transparent 75%)",
      },
      boxShadow: {
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        "glow-gold": "0 0 20px -2px rgba(245, 158, 11, 0.5)",
        "glow-blue": "0 0 25px -3px rgba(54, 124, 203, 0.5)",
        "glow-emerald": "0 0 20px -2px rgba(16, 185, 129, 0.5)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 3s ease-in-out infinite",
        "shimmer": "shimmer 2.5s infinite linear",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        }
      }
    },
  },
  plugins: [],
};
