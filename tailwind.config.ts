import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        paper: "var(--bg)",
        line: "var(--line)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        panel: "#FFFFFF",
      },
      fontFamily: {
        title: ["var(--font-anton)", "var(--font-archivo)", "sans-serif"],
        sans: ["var(--font-archivo)", "-apple-system", "Helvetica Neue", "sans-serif"],
        serif: ["var(--font-archivo)", "-apple-system", "Helvetica Neue", "sans-serif"],
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        input: "0 -1px 0 rgba(17, 17, 17, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
