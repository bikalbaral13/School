/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0b1d3a",
          50: "#eef2f9",
          100: "#d6dff0",
          200: "#aebfdf",
          300: "#7e98c7",
          400: "#5274ad",
          500: "#2f5391",
          600: "#1f3f78",
          700: "#152e5b",
          800: "#0e2147",
          900: "#0b1d3a"
        },
        gold: {
          DEFAULT: "#c9a14a",
          50: "#fbf6e8",
          100: "#f3e6bf",
          200: "#e8d390",
          300: "#dcbf61",
          400: "#cfac3c",
          500: "#c9a14a",
          600: "#a78232",
          700: "#7f6326",
          800: "#5a461b",
          900: "#3a2d11"
        }
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "sans-serif"]
      }
    }
  },
  plugins: []
};
