/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Preparando una paleta profesional para nuestro PM Studio
        nexus: {
          dark: '#0f172a',    // Slate 900
          primary: '#3b82f6', // Blue 500
          accent: '#10b981',  // Emerald 500 para la Ruta Crítica
        }
      }
    },
  },
  plugins: [],
}