/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00e5ff",
        dark: "#0f2027",
      },
    },
  },
  plugins: [],
}
