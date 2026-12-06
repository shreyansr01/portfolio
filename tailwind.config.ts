import type { Config } from "tailwindcss";
import tailwindAnimate from "tailwindcss-animate";

const config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        warm: {
          50: "rgb(var(--warm-50) / <alpha-value>)",
          100: "rgb(var(--warm-100) / <alpha-value>)",
          200: "rgb(var(--warm-200) / <alpha-value>)",
          300: "rgb(var(--warm-300) / <alpha-value>)",
          400: "rgb(var(--warm-400) / <alpha-value>)",
          500: "rgb(var(--warm-500) / <alpha-value>)",
          600: "rgb(var(--warm-600) / <alpha-value>)",
          700: "rgb(var(--warm-700) / <alpha-value>)",
          800: "rgb(var(--warm-800) / <alpha-value>)",
          900: "rgb(var(--warm-900) / <alpha-value>)",
          950: "rgb(var(--warm-950) / <alpha-value>)",
        },
        emerald: {
          300: "rgb(var(--accent-300) / <alpha-value>)",
          400: "rgb(var(--accent-400) / <alpha-value>)",
          500: "rgb(var(--accent-500) / <alpha-value>)",
          600: "rgb(var(--accent-600) / <alpha-value>)",
        },
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
      },
    },
  },
  plugins: [tailwindAnimate],
} satisfies Config;

export default config;
