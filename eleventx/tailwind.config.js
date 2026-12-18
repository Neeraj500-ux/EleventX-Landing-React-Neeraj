/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1B1646',
        marigold: '#F7A81B',
        hibiscus: '#D92F6B',
        mist: '#EEEAFB',
        chalk: '#FBFAFF',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
