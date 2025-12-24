/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medGray: '#1f2937', // medium gray
        lightGray: '#d1d5db', // light gray
        darkGray: '#020617', // dark gray
        darkBlue: '#1e3a8a' // dark blue
      },
      fontFamily: {
        sans: ['Assistant', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
};
