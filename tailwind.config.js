/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          DEFAULT: '#3B1F0A',
          light: '#6B3A1F',
          dark: '#1A0A04',
        },
        cream: {
          DEFAULT: '#F5ECD7',
          light: '#FAF5EB',
          dark: '#E8D5B0',
        },
        gold: {
          DEFAULT: '#C9933A',
          light: '#E2B86A',
          dark: '#A07228',
        },
        roast: {
          DEFAULT: '#8B4513',
          light: '#A0522D',
          dark: '#5C2E0A',
        },
        warm: {
          DEFAULT: '#F4E0C4',
          light: '#FDF6EC',
          dark: '#D4B896',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['Cormorant Garamond', 'serif'],
      },
      fontSize: {
        'display-lg': ['72px', { lineHeight: '1.2' }],
        'display-md': ['56px', { lineHeight: '1.2' }],
        'display-sm': ['40px', { lineHeight: '1.2' }],
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};
