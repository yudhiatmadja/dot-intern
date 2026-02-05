/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.ejs"],
  theme: {
    extend: {
      colors: {
        primary: '#4f46e5', // Indigo 600
        secondary: '#64748b', // Slate 500
        dark: '#0f172a', // Slate 900
        light: '#f8fafc', // Slate 50
      }
    },
  },
  plugins: [],
}
