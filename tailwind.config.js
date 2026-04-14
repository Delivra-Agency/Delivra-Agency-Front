/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'delivery-purple': '#1A162E',
        'delivery-card': '#25213E',
        'delivery-green': '#82C91E',
        'delivery-light-green': '#A3E635',
      }
    },
  },
  plugins: [],
}