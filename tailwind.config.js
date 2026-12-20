/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Identidad "biblioteca pública cívica y luminosa": papel frío (no
        // crema cálido), tinta petróleo, sello rojo escaso y hoja verde.
        papel: '#F6F7F5',
        'papel-hondo': '#E8ECE8',
        tinta: '#16242D',
        'tinta-suave': '#485B65',
        linea: '#D3DAD6',
        sello: '#B42318',
        hoja: '#2F7A52',
        // Colores de lomo por género: codifican información, no decoran.
        'lomo-azul': '#2E5E73',
        'lomo-mostaza': '#C98A1B',
        'lomo-ciruela': '#7A3B5E',
      },
      fontFamily: {
        display: [
          '"Bricolage Grotesque Variable"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          '"Instrument Sans Variable"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        // Elevación mínima y propia para el catálogo (nada de sombra gris
        // genérica rgba(0,0,0,.1)).
        fila: '0 1px 0 0 rgba(22, 36, 45, 0.08), 0 8px 24px -18px rgba(22, 36, 45, 0.45)',
      },
      keyframes: {
        'fila-entra': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fila-entra': 'fila-entra 280ms ease-out both',
      },
    },
  },
  plugins: [],
}
