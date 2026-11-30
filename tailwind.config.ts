import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050B18",
          900: "#0A1428",
          800: "#112240",
          700: "#1D3557",
        },
        cyan: {
          400: "#22D3EE",
          500: "#06B6D4",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
