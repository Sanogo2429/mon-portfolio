/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Palette de la signalétique d'aéroport : panneaux noirs, flèches jaunes, sol gris clair
      colors: {
        encre: '#17191C',
        volet: '#2B2E33',
        jaune: '#FFD400',
        sol: '#E1E5E8',
        gris: '#50565E',
        vert: '#2FBF71',
      },
      // B612 : la police dessinée pour les écrans de cockpit
      fontFamily: { sans: ['B612', 'Verdana', 'sans-serif'] },
    },
  },
  plugins: [],
}
