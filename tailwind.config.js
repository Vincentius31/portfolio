/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        cream: {
          50: '#FAFAF7',
          100: '#F5F4EE',
          200: '#EEECE3',
        },
        ink: {
          900: '#0F0F0E',
          800: '#1C1C1A',
          700: '#2E2E2B',
          600: '#4A4A46',
          500: '#6B6B66',
          400: '#9A9A94',
          300: '#B8B8B2',
        },
        gold: {
          400: '#C9A84C',
          500: '#B8923A',
          600: '#9A7A2E',
        }
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
