/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:    '#0071b3',
          blueDark:'#005a90',
          blueLight:'#e6f3fb',
          nav:     '#282930',
          footer:  '#404959',
          body:    '#f6f7f8',
          orange:  '#e8671a',
        },
      },
      fontFamily: {
        sans: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

