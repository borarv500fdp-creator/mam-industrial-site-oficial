import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { obsidian: "#070708", graphite: "#0F1012", ember: "#FF5500" }, fontFamily: { sans: ["Arial", "sans-serif"], mono: ["monospace"] } } },
  plugins: []
};
export default config;
