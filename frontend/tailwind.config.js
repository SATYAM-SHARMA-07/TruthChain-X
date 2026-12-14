/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { paper: "#F6F7F9", ink: "#1B2430", verify: "#1E7F5C", brick: "#B54A3F", chain: "#3A3F8F" },
      fontFamily: { editorial: ["Newsreader", "Georgia", "serif"], sans: ["IBM Plex Sans", "system-ui", "sans-serif"], mono: ["IBM Plex Mono", "ui-monospace", "monospace"] }
    }
  },
  plugins: []
};
