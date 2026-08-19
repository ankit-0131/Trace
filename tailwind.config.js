/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        trace: {
          bg: "var(--trace-bg)",
          secondary: "var(--trace-secondary)",
          surface: "var(--trace-surface)",
          elevated: "var(--trace-elevated)",
          border: "var(--trace-border)",
          textPrimary: "var(--trace-text-primary)",
          textSecondary: "var(--trace-text-secondary)",
          accent: "var(--trace-accent)",
          success: "var(--trace-success)",
          warning: "var(--trace-warning)",
          error: "var(--trace-error)",
        },
      },
      fontFamily: {
        sans: ["'Playpen Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      borderRadius: {
        DEFAULT: "4px",
      },
    },
  },
  plugins: [],
}
