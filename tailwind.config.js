/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        govNavy: {
          50: '#f0f4f9',
          100: '#e1e9f2',
          200: '#c2d2e6',
          300: '#94b2d3',
          400: '#608cbc',
          500: '#3e70a2',
          600: '#2f5986',
          700: '#26486c',
          800: '#1d354e',
          900: '#0c1a2c', // Primary Navy Blue
          950: '#08111e',
        },
        govSaffron: {
          50: '#fffbf0',
          100: '#feeed1',
          200: '#fddba3',
          300: '#fbc16c',
          400: '#fa9d34',
          500: '#f97c17', // Saffron Accent
          600: '#e05c0b',
          700: '#ba430c',
          800: '#94330f',
          900: '#792a0f',
        },
        govTeal: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6', // Secondary Teal Accent
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
