/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          light: '#F7F5F2',
          medium: '#EDE8E0',
          warm: '#E6DDD1',
          dark: '#D4C9B8',
        },
        gray: {
          soft: '#FAF9F7',
          border: '#E0D9CE',
        },
        charcoal: '#3A352E',
        black: {
          soft: '#2A2520',
        },
        accent: {
          terracotta: '#C9A882',
          sage: '#B8A99A',
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '12px',
      },
      transitionDuration: {
        DEFAULT: '300ms',
      },
    },
  },
  plugins: [],
}

