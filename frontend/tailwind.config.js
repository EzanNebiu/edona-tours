/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0a2240',
        blue: '#1a5fa8',
        sky: '#2e8fcf',
        gold: '#c9a84c',
        'gold-light': '#e8cb7a',
        cream: '#f8f5f0',
        light: '#eef4fb',
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'serif'],
        body: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
