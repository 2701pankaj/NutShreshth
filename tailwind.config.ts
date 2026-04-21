import type { Config } from "tailwindcss";

export default {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: "#0D3A34",
          gold: "#D7B16B",
          cream: "#F4ECDC",
          dark: "#0A2320"
        }
      }
    }
  },
  plugins: []
} satisfies Config;
