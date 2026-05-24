/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        mint: {
          50: "#F0F7F4",
          100: "#D9EDE3",
          200: "#B3DBC8",
          300: "#A8C8B8",
          400: "#7DB89E",
          500: "#5AA884",
          600: "#3D8A66",
          700: "#2D6B4E",
          800: "#1E4D37",
          900: "#0F2E21",
        },
        cream: {
          50: "#FFFDF7",
          100: "#FFF9E8",
          200: "#FFF3D1",
          300: "#FFEAAD",
          400: "#FFE08A",
          500: "#FFD666",
        },
        warm: {
          50: "#FFF8F0",
          100: "#FFEFD9",
          200: "#FFE0B3",
          300: "#FFD08C",
          400: "#FFC066",
          500: "#FFB040",
        },
      },
      fontFamily: {
        pretendard: ["Pretendard"],
      },
    },
  },
  plugins: [],
};
