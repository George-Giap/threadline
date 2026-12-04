/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Jost', 'sans-serif'],
      },
      padding: {
        page: 'max(3rem, calc((100vw - 72rem) / 2))',
      },
    },
  },
  plugins: [],
}