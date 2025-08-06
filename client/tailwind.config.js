/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f472b6', // Rosa delicado
        secondary: '#fbcfe8',
        dark: '#4a042c',
      }
    },
  },
  plugins: [],
}