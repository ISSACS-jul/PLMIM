/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        espacio: {
          950: 'var(--color-fondo)',
          900: 'var(--color-superficie)',
          800: 'var(--color-elevado)',
          700: 'var(--color-borde)',
        },
        tema: {
          fondo: 'var(--color-fondo)',
          superficie: 'var(--color-superficie)',
          elevado: 'var(--color-elevado)',
          borde: 'var(--color-borde)',
          texto: 'var(--color-texto)',
          suave: 'var(--color-texto-suave)',
          acento: 'var(--color-acento)',
          'acento-texto': 'var(--color-acento-texto)',
          botanico: 'var(--color-botanico)',
          cielo: 'var(--color-cielo)',
          lavanda: 'var(--color-lavanda)',
          rosa: 'var(--color-rosa)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
