import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F7F5F1',
          50: '#FBFAF7',
          100: '#F7F5F1',
          200: '#EFEBE3',
          300: '#E2DCD0',
        },
        ink: {
          DEFAULT: '#0E1B1F',
          50: '#F3F5F5',
          100: '#D7DDDE',
          200: '#A5B0B3',
          300: '#6E7C80',
          400: '#3D4D52',
          500: '#1A2A2F',
          600: '#0E1B1F',
          700: '#081214',
        },
        mint: {
          DEFAULT: '#7FB8A3',
          50: '#F1F8F5',
          100: '#DCEDE4',
          200: '#B6DCC8',
          300: '#9ACBB3',
          400: '#7FB8A3',
          500: '#5FA088',
          600: '#48816C',
          700: '#345E4F',
        },
        gold: {
          DEFAULT: '#C9A961',
          100: '#F5EBD0',
          300: '#E0CD93',
          400: '#D2B776',
          500: '#C9A961',
          600: '#A6884A',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.08em' }],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      maxWidth: {
        container: '1320px',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-quart': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
