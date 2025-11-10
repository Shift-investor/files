/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        tealcustom: {
          600: '#0f766e',
          400: '#00C4B3'
        }
      }
    },
  },
  plugins: [],
}
