/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          50: '#f1f8f1',
          100: '#ddeedb',
          200: '#bbdfb8',
          300: '#8fca8b',
          400: '#64af5f',
          500: '#43923f',
          600: '#32742e',
          700: '#295c27',
          800: '#234a22',
          900: '#1e3d1e',
        },
        earth: {
          50: '#faf7f2',
          100: '#f3eadf',
          200: '#e5d1bc',
          300: '#d3b190',
          400: '#c08b60',
          500: '#b27447',
          600: '#a35f3b',
          700: '#884c33',
          800: '#6d3e2d',
          900: '#583526',
        }
      }
    },
  },
  plugins: [],
}
