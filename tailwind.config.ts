import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FAF6EF",
        surface: "#FFFCF7",
        ink: "#49372E",
        sand: "#F0E2D2",
        clay: {
          50: "#FBF3EC",
          100: "#F4E4D8",
          200: "#EED6C5",
          300: "#E4B99D",
          500: "#D58B62",
          600: "#A65F3F",
          700: "#8F4E33",
          800: "#713C29",
        },
        line: "#E9DED2",
        muted: "#89796E",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Noto Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
        serif: ["Iowan Old Style", "Noto Serif SC", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 2px 12px rgba(73, 55, 46, 0.055)",
        popover: "0 8px 28px rgba(73, 55, 46, 0.12)",
        header: "0 1px 0 rgba(73, 55, 46, 0.06)",
      },
      maxWidth: {
        site: "1280px",
      },
    },
  },
  plugins: [],
} satisfies Config;
