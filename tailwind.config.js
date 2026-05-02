/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: '#e7fbff',
          100: '#c9f4ff',
          400: '#16a3d4',
          600: '#04759d',
          800: '#07516c',
          950: '#082635',
        },
        sand: '#f2dfbf',
        shell: '#fff7ec',
        sunset: '#f47a44',
        ink: '#101820',
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        surf: '0 22px 60px rgba(8, 38, 53, 0.18)',
      },
    },
  },
  plugins: [],
};
