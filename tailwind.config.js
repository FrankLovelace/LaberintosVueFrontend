/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF1F8',
          100: '#D8E0F0',
          700: '#2E3E8C',
          800: '#233074',
          900: '#1B2559',
          950: '#11183F',
        },
        accent: {
          50: '#FEF3EC',
          500: '#E86314',
          600: '#CF530B',
          700: '#B04407',
        },
        surface: '#F4F6F9',
        ink: '#141923',
      },
      fontFamily: {
        display: ['Barlow', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['IBM Plex Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
