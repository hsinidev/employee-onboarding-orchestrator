/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#050910',
        'surface-workflow': '#0b1422',
        'surface-card': '#122035',
        'accent-teal': '#0d9488',
        'accent-mint': '#10b981',
        'accent-amber': '#f59e0b',
        'accent-cyan': '#06b6d4',
        'border-teal': '#1d3350',
      },
    },
  },
  plugins: [],
}
