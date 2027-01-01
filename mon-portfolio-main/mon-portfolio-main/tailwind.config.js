/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: { encre: '#1C1C1C', gris: '#626262', trait: '#DADADA' },
      fontFamily: { sans: ['"Libre Franklin Variable"', 'Helvetica', 'Arial', 'sans-serif'] },
    },
  },
  plugins: [],
}
