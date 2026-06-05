import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050816",
        panel: "#0B1024",
        line: "#1E2A4A",
        neon: "#28D8FF",
        violet: "#8B5CF6",
        mint: "#35F6B6"
      },
      boxShadow: {
        glow: "0 0 36px rgba(40, 216, 255, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
