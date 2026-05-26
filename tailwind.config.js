/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        skybrand: "#4BBCF4",
        turquoise: "#61C0BF",
        mint: "#BBDED6",
        coral: "#FFB6B9",
        ink: "#0E0A0A",
        navy: "#143079",
        sand: "#F3EEE6",
        ivory: "#FBFAF7",
      },
      fontFamily: {
        serif: ["Playfair Display", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "Lato", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(20, 48, 121, 0.08)",
        card: "0 10px 28px rgba(14, 10, 10, 0.07)",
      },
    },
  },
  plugins: [],
};
