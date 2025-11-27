/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        g700: "var(--grey-700)",
        g600: "var(--grey-600)",
        g500: "var(--grey-500)",
        g400: "var(--grey-400)",
        g300: "var(--grey-300)",
        g200: "var(--grey-200)",
        g100: "var(--grey-100)",
        g000: "var(--grey-000)",
        stroke: "var(--stroke)",
        hover: "var(--item-hover)"
      },
    },
  },
  plugins: [],
}

