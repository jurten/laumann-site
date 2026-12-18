/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6EF",   // fondo
        ink: "#1E2433",     // texto principal
        navy: "#1B2E4B",    // marca
        sand: "#EFE7DC",    // fondo cálido neutro
        accent: "#8E3B46",  // bordó: acento de marca (7.6:1 con texto blanco)
        "accent-soft": "#E8D3CF", // bordó claro: fondos y decoración
        sage: "#DDE7DF",    // fondos alternados
        muted: "#4A5263",   // texto secundario (7.3:1 sobre cream)
        line: "#E4DCCB",    // bordes
        error: "#B42318",   // mensajes de error (6.6:1 sobre blanco)
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        base: ["1.125rem", { lineHeight: "1.65" }],
      },
      boxShadow: {
        soft: "0 18px 40px -20px rgba(30, 36, 51, 0.18)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
