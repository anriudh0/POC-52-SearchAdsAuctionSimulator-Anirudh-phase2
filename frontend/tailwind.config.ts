import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rails: {
          bg: "#05070a",
          surface: "#0a0f16",
          border: "#1e293b",
          cyan: "#22d3ee",
          indigo: "#818CF8"
        }
      },
      fontFamily: {
        sans: ["Inter", "Geist", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 0 0.5px rgba(56, 189, 248, 0.7), 0 0 18px rgba(56, 189, 248, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
