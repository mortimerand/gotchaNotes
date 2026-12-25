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
        canvas: "#F7F6F0",
        ink: "#29332B",
        sage: {
          50: "#F4F7F1",
          100: "#E9EFE5",
          200: "#DCE6D6",
          300: "#BCCDB5",
          500: "#789178",
          600: "#607D62",
          700: "#496B4D",
          800: "#38553D",
        },
        line: "#E2E5DC",
        muted: "#727B72",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 8px 28px rgba(54, 73, 52, 0.055)",
        header: "0 1px 0 rgba(61, 79, 58, 0.07)",
      },
      maxWidth: {
        site: "1360px",
      },
    },
  },
  plugins: [],
} satisfies Config;
