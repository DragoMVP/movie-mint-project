/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          400: "#f97316",
          500: "#ea580c",
          600: "#c2410c"
        },
        accent: "#06b6d4",
        surface: "#0f172a"
      },
      boxShadow: {
        glow: "0 0 40px rgba(249, 115, 22, 0.18)"
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top, rgba(249,115,22,0.25), transparent 35%), linear-gradient(135deg, rgba(2,6,23,0.98), rgba(15,23,42,0.92))"
      }
    }
  },
  plugins: []
};
