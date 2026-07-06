import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "sans-serif"], heading: ["Space Grotesk", "sans-serif"] },
      colors: {
        electric: "#2563EB", orange: "#F97316",
        bg: { DEFAULT: "#0A0A0A", card: "#141414", muted: "#1a1a1a" },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
