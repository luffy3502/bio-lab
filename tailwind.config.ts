import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        biolab: {
          red: "#ff1f2f",
          wine: "#8f0f1b",
          black: "#050505",
          graphite: "#161111",
          white: "#ffffff"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 70px rgba(143, 15, 27, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
