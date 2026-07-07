/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#E8622A",
          dark: "#1A1A2E",
          sand: "#F5F2ED",
          accent: "#FFB830",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Syne", "ui-sans-serif", "sans-serif"],
      },
    },
  },
  plugins: [],
};
