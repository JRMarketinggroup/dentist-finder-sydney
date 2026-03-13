import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#e6f5f5",
          100: "#b3e0e0",
          200: "#80cccc",
          300: "#4db8b8",
          400: "#269e9e",
          500: "#0B6E6E",
          600: "#095c5c",
          700: "#074a4a",
          800: "#053838",
          900: "#032626",
        },
        navy: {
          50: "#e8ecf1",
          100: "#b9c5d4",
          200: "#8a9eb7",
          300: "#5b779a",
          400: "#3a5880",
          500: "#1a3a5c",
          600: "#15304d",
          700: "#10263e",
          800: "#0b1c2f",
          900: "#061220",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
