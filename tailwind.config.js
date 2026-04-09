/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primaryPurple: "#6427A6",
        primaryWhite: "#FDFDFD",
        primaryGray: "#878787",
        primaryBlack: "#282828",
        primaryGold: "#EFD290"
      },
        fontFamily: {
        helvetica: ["Helvetica Now Display", "sans-serif"],
        }
    },
  },
  plugins: [],
}

