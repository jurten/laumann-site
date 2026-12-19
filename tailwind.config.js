/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        cream: "#F3EFE7",   // papel cálido (fondo)
        ink: "#1C1B19",     // tinta: texto, botones y filetes fuertes (15:1 sobre papel)
        sand: "#E8E1D5",    // papel más oscuro
        accent: "#8E3B46",  // bordó: único acento (línea firma, subrayados, hover)
        muted: "#504C45",   // texto secundario (7.4:1 sobre papel)
        line: "#D8D0C2",    // filetes finos decorativos
        field: "#77736C",   // bordes de campos (4.7:1 sobre blanco)
        error: "#B42318",   // mensajes de error (6.6:1 sobre blanco)
      },
      fontFamily: {
        display: ["Newsreader", "Georgia", "serif"],
        sans: ["Atkinson Hyperlegible Next", "Atkinson Hyperlegible", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        base: ["1.125rem", { lineHeight: "1.65" }],
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
