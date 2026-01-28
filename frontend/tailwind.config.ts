import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: "#89CFF0",      // Azul bebê
        secondary: "#A7D8F0",    // Azul bebê claro
        accent: "#5FB3E0",       // Azul bebê mais vibrante
      },
    },
  },
  plugins: [],
};
export default config;
