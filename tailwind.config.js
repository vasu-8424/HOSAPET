/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        // Primary colors used across the site
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6', // blue-500
          600: '#2563eb',
          700: '#1d4ed8',
        },
        // Template specific colors
        tcyan: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#1fc8dc', // The exact brand cyan
          600: '#0891b2',
          700: '#0e7490',
        },
        tyellow: {
          100: '#fef3c7',
          400: '#fcd34d',
          500: '#ecc440', // The exact button yellow
        },
        tred: {
          400: '#fb7185',
          500: '#fa5a72', // The bold coral pink
        },
        tbg: '#f8fafc',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '2rem',
        '4xl': '3rem',
      }
    },
  },
  plugins: [],
}
