/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        primary: '#2e7d32',
        secondary: '#4CAF50',
        accent: '#ff9800',
      },
    },
  },
  plugins: [],
}
