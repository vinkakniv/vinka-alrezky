/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"SF Pro Display"',
          'Inter',
          'system-ui',
          'sans-serif',
        ],
        display: [
          '"SF Pro Display"',
          '-apple-system',
          'BlinkMacSystemFont',
          'Inter',
          'system-ui',
          'sans-serif',
        ],
      },
      colors: {
        surface: '#f5f5f7',
        'dark-grey': '#6e6e73',
        apple: {
          blue: {
            50: '#eef6ff',
            100: '#dcecff',
            200: '#b8daff',
            400: '#3b95ff',
            500: '#1a80f5',
            600: '#27ADFA',
            700: '#005ac4',
          },
        },
      },
    },
  },
  plugins: [],
};
