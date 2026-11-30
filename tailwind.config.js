/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#173e2e",
        muted: "#798c82",
        line: "#e2eae4",
        paper: "#f7f9f7",
        card: "#ffffff",
        sage: {
          DEFAULT: "#1e463c",
          deep: "#14332c",
        },
        gold: "#9c7b52",
        kicker: "#5b8976",
        btn: {
          DEFAULT: "#18583f",
          hover: "#104730",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
