/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        orbe: {
          navy: '#0e1a3d',
          'navy-soft': '#1f3470',
          blue: '#2856f4',
          'blue-soft': '#e9efff',
          ink: '#0f1828',
          muted: '#5b6477',
          subtle: '#8993a5',
          line: '#e2e6ed',
          bg: '#f4f6fb',
          side: '#a8b8dd',
        },
        success: { DEFAULT: '#11996b', soft: '#e2f6ed' },
        danger: { DEFAULT: '#d43b3b', soft: '#fdebeb' },
        warning: { DEFAULT: '#a8690f', soft: '#fff4db' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
