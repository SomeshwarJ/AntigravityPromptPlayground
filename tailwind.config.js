/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          900: '#0d0f14',
          800: '#13161e',
          700: '#1a1e29',
          600: '#222739',
          500: '#2a3045',
          400: '#353d55',
        },
        accent: {
          DEFAULT: '#6d6bfa',
          hover: '#5a58e8',
          light: '#9b99ff',
          glow: 'rgba(109, 107, 250, 0.25)',
        },
        border: {
          DEFAULT: '#2a3045',
          light: '#353d55',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(109, 107, 250, 0.3)',
        card: '0 4px 24px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
}
