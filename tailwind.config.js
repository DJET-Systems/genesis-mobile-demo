/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        genesis: {
          teal: '#008080',
          deep: '#0A5C66',
          amber: '#F28C28',
          sage: '#EBF4F4',
          mist: '#F4F9F9',
          obsidian: '#081117',
          midnight: '#0E1D25',
          gold: '#C5A059',
          goldLight: '#E8C97A',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Cairo"', '"Segoe UI"', '"Dubai"', 'Tahoma', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', '"Segoe UI"', '"Dubai"', 'Tahoma', 'sans-serif'],
        serif: ['"Playfair Display"', '"Cairo"', '"Segoe UI"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Cairo"', '"Segoe UI"', 'Tahoma', 'monospace'],
      },
    },
  },
  plugins: [],
};
