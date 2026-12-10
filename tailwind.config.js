/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./app.js"],
  theme: {
    extend: {
      colors: {
        pearl: "#FAF8F4",
        silverStone: "#F2EFEA",
        warmSand: "#E5DEC9",
        sandDeep: "#B5A689",
        hairline: "#DFD8CC",
        charcoal: "#262523",
        slateMuted: "#6B6862"
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "Inter", "sans-serif"]
      }
    }
  }
};
