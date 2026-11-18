/** @type {import('tailwindcss').Config} */
// Paleta original del sitio, con nombres semánticos.
module.exports = {
  content: ["./*.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        canvas: "#fbf8fe",        // fondo principal (surface)
        mist: "#f6f2f8",          // fondo alternado (surface-container-low)
        fog: "#f0edf2",           // fondo alternado (surface-container)
        navy: "#001b3d",          // marca: botones y bloques oscuros (primary-container)
        ink: "#1b1b1f",           // texto principal (on-surface)
        muted: "#44474e",         // texto secundario (on-surface-variant), 9:1 sobre canvas
        line: "#c4c6cf",          // bordes suaves (outline-variant)
        "line-strong": "#74777f", // bordes de campos (outline), 4.5:1 sobre blanco
        sky: "#adc7f8",           // acento sobre fondo oscuro (inverse-primary)
        "sky-light": "#d6e3ff",   // acento de fondo (primary-fixed)
        steel: "#6a85b2",         // acento decorativo (on-primary-container)
        error: "#ba1a1a",
      },
      fontFamily: {
        display: ["Newsreader", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        base: ["1.125rem", { lineHeight: "1.65" }],
      },
      boxShadow: {
        editorial: "0 24px 32px -12px rgba(27, 27, 31, 0.04)",
        "editorial-hover": "0 28px 40px -14px rgba(27, 27, 31, 0.12)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
