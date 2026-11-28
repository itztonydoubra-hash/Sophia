/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#f0f4ff',
          100: '#dce6fa',
          200: '#b8ccf4',
          300: '#85a7eb',
          400: '#4d7de0',
          500: '#2a5bd4',
          600: '#1e3a5f',
          700: '#1a3254',
          800: '#152947',
          900: '#0d1f35',
          950: '#070f1a',
        },
        sky: {
          pale: '#e8f4fd',
          soft: '#bde0f8',
          mid:  '#7ec8f0',
          base: '#0ea5e9',
          deep: '#0284c7',
        },
        cream: '#fafaf8',
        slate: {
          subtle: '#f8fafc',
          light:  '#f1f5f9',
          mid:    '#94a3b8',
          dark:   '#475569',
          text:   '#1e293b',
        },
        gold: {
          light: '#f0d98e',
          base:  '#c9a84c',
          dark:  '#a8832a',
        },
      },
      fontFamily: {
        sans:    ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'float':        'float 7s ease-in-out infinite',
        'float-slow':   'float 10s ease-in-out infinite',
        'float-fast':   'float 4s ease-in-out infinite',
        'fade-up':      'fadeUp 0.65s ease-out forwards',
        'fade-in':      'fadeIn 0.5s ease-out forwards',
        'slide-left':   'slideLeft 0.6s ease-out forwards',
        'slide-right':  'slideRight 0.6s ease-out forwards',
        'pulse-soft':   'pulseSoft 3s ease-in-out infinite',
        'bounce-soft':  'bounceSoft 2.5s ease-in-out infinite',
        'spin-slow':    'spin 25s linear infinite',
        'shimmer':      'shimmer 2.5s linear infinite',
        'scale-in':     'scaleIn 0.4s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-18px)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideLeft: {
          '0%':   { opacity: '0', transform: 'translateX(-36px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%':   { opacity: '0', transform: 'translateX(36px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.6' },
        },
        bounceSoft: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },
      boxShadow: {
        'card':      '0 2px 20px rgba(0,0,0,0.055)',
        'card-md':   '0 6px 32px rgba(0,0,0,0.09)',
        'card-lg':   '0 14px 48px rgba(0,0,0,0.13)',
        'navy':      '0 4px 24px rgba(13,31,53,0.18)',
        'navy-lg':   '0 12px 48px rgba(13,31,53,0.28)',
        'sky':       '0 4px 20px rgba(14,165,233,0.14)',
        'sky-lg':    '0 10px 40px rgba(14,165,233,0.22)',
        'inner-top': 'inset 0 2px 8px rgba(0,0,0,0.06)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'dot-pattern':     'radial-gradient(circle, #0ea5e910 1px, transparent 1px)',
      },
      backgroundSize: {
        'dot': '28px 28px',
      },
    },
  },
  plugins: [],
}
