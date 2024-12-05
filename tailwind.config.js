/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
      'sk-yellow':'#FFAF00',
      'sk-violet':'#754FA0',
      'sk-red':'#FF004F',
      }
    },
  },
  plugins: [],
}