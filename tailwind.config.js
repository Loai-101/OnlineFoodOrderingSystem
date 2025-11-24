/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mcd-red': '#DC143C',
        'mcd-red-dark': '#C1122F',
        'mcd-yellow': '#FFC72C',
        'mcd-yellow-dark': '#FFB81C',
      },
    },
  },
  plugins: [],
}


