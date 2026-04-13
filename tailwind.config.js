/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['Anton', 'sans-serif'],
        condiment: ['Condiment', 'cursive'],
      },
      colors: {
        bg: '#010828',
        cream: '#EFF4FF',
        neon: '#6FFF00',
      },
    },
  },
  plugins: [],
}
