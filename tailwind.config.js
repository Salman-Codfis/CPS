/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7ff",
          100: "#d9ecff",
          200: "#b7dcff",
          300: "#8ec8ff",
          400: "#5dabff",
          500: "#2e8bff",
          600: "#166fe0",
          700: "#1259b3",
          800: "#104e99",
          900: "#0d417e"
        }
      }
    },
  },
  plugins: [],
}
