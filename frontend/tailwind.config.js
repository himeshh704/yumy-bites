/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFF3E0',
        choco: '#3E2723',
        caramel: '#D4A373',
        forest: '#1A3D36',
        cherry: '#D32F2F',
        gold: '#F2C335',
      },
      fontFamily: {
        sans: ['"Nunito"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      }
    },
  },
  plugins: [],
}