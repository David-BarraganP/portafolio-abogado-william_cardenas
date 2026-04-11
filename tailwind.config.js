/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Lato', 'sans-serif'],
        elegant: ['Cormorant Garamond', 'serif'],
      },
      colors: {
        navy: '#1a3a5c',
        'navy-dark': '#0f2440',
        'navy-mid': '#1e4976',
        gold: '#c9a84c',
        'gold-light': '#e8d5a3',
        cream: '#f8f7f4',
        'cream-dark': '#f0ede6',
        'cream-border': '#e8e3d8',
        slate: '#4a5568',
        'slate-light': '#7a94ac',
        'slate-dim': '#5a7a94',
        'slate-muted': '#9aacbc',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
      },
    },
  },
  plugins: [],
}
