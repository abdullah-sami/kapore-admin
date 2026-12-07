/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Kapore Admin palette — dark industrial + warm amber accent
        surface: {
          DEFAULT: '#0f0f0f',
          1: '#161616',
          2: '#1e1e1e',
          3: '#282828',
          4: '#333333',
        },
        accent: {
          DEFAULT: '#e8a04b',
          light: '#f0bb77',
          dark: '#c07b28',
        },
        muted: '#6b6b6b',
        border: '#2e2e2e',
        success: '#4caf82',
        warning: '#e8a04b',
        danger: '#e05c5c',
        info: '#5c9ee0',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}