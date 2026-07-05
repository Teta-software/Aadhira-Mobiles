/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#00151e',
          cream: '#FFFDD0',
        },
        cream: {
          50:  '#FFFEF5',
          100: '#FFFDD0',
          200: '#FFF9A8',
          300: '#FFF380',
          400: '#EDE8A0',
          500: '#D4CE7A',
        },
        forest: {
          50:  '#e0f4f8',
          100: '#b8dfe8',
          200: '#5ab8d4',
          300: '#1a9bbf',
          400: '#0d6e8a',
          500: '#00151e',   // primary brand dark
          600: '#001018',
          700: '#000e14',
          800: '#000a0f',
          900: '#00080c',
        },
      },
      fontFamily: {
        display: ['"Big John"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'pulse-dark': 'pulseDark 2s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseDark: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0,21,30,0.4)' },
          '50%': { boxShadow: '0 0 0 15px rgba(0,21,30,0)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
