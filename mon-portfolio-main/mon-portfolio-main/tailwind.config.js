/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Palette « heure bleue » : prise dans les photos d'Abidjan et de Paris
      colors: {
        nuit: '#0A1A33',
        lagune: '#1D49C6',
        brume: '#EDF1F7',
        ardoise: '#4D5C76',
        phare: '#F7CF6B', // la lumière de la tour Eiffel : uniquement sur fond sombre, par petites touches
      },
      fontFamily: {
        titre: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Hanken Grotesk Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
