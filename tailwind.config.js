/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#03060f',
        navy: {
          950: '#040814',
          900: '#081024',
          800: '#0e1936',
          700: '#16254a',
        },
        gold: {
          200: '#f5e1a4',
          300: '#e8c973',
          400: '#d4af37',
          500: '#b89222',
          600: '#8d6e15',
        },
        emerald: {
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        gold: '0 0 30px rgba(212, 175, 55, 0.22), 0 0 60px rgba(212, 175, 55, 0.08)',
        'gold-strong': '0 0 40px rgba(212, 175, 55, 0.4), 0 0 80px rgba(212, 175, 55, 0.16)',
        emerald: '0 0 30px rgba(16, 185, 129, 0.22), 0 0 60px rgba(16, 185, 129, 0.08)',
        glass: '0 24px 64px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      },
      backgroundImage: {
        'radial-gold': 'radial-gradient(circle, rgba(212,175,55,0.22) 0%, transparent 70%)',
        'radial-emerald': 'radial-gradient(circle, rgba(16,185,129,0.18) 0%, transparent 70%)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'shimmer': 'shimmer 4s linear infinite',
        'pulse-glow': 'pulseGlow 3.5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
};
