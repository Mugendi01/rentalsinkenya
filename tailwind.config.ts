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
        brand: {
          darkest: "#060D18",
          navy: "#0B192C",
          surface: "#0F223D",
          royal: "#1B365D",
          muted: "#23497B",
          accent: "#0284C7",
          light: "#38BDF8",
          ice: "#E0F2FE",
        },
        kenya: {
          green: "#059669",
          emerald: "#10B981",
          gold: "#D97706",
          dark: "#0F172A",
        },
        canvas: {
          light: "#F8F9FA",
          card: "#FFFFFF",
          muted: "#F1F3F5",
        }
      },
      fontFamily: {
        sans: [
          "'Plus Jakarta Sans'",
          "var(--font-jakarta)",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "sans-serif",
        ],
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.25rem",
        "5xl": "3rem",
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(11, 25, 44, 0.05)',
        'soft-md': '0 8px 24px -4px rgba(11, 25, 44, 0.08)',
        'soft-lg': '0 16px 36px -6px rgba(11, 25, 44, 0.1)',
        'soft-xl': '0 24px 50px -10px rgba(11, 25, 44, 0.12)',
        'float': '0 20px 40px -15px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
};

export default config;
