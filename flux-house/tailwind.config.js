/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        'surface-soft': '#F5F5F7',
        'border-subtle': '#E5E7EB',
        'text-muted': '#6E6E73',
        'primary': '#000000',
        'on-surface': '#1A1C1C',
        'surface-container': '#EEEEEE',
        'surface-container-high': '#E8E8E8',
      },
      maxWidth: {
        'container-max': '1200px',
      },
    },
  },
  plugins: [],
}
