/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#FF7518",
          light: "#ff9130",
          soft: "#FFF1E6",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,.04)",
        "card-hover": "0 4px 14px rgba(16,24,40,.07)",
      },
    },
  },
  plugins: [],
  darkMode:'class'
}
