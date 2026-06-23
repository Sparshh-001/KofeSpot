import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2b211c",
        roast: "#5c3d2e",
        cream: "#f6f1e8",
        latte: "#e9ddcb",
        sage: "#87937b",
      },
      boxShadow: { soft: "0 18px 50px rgba(64, 43, 32, 0.10)" },
    },
  },
  plugins: [],
} satisfies Config;
