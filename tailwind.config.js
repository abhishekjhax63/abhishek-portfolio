/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#08090B',
        graphite: '#14171C',
        platinum: '#C7CDD4',
        pearl: '#F4F6F8',
        ice: '#77BFFF',
        gold: '#CBB58B',
        ink: {
          900: '#050608',
          800: '#08090B',
          700: '#0D0F13',
          600: '#14171C',
          500: '#1B1F26',
          400: '#242A33',
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.06em',
        editorial: '-0.03em',
        widest: '0.35em',
      },
      maxWidth: {
        '8xl': '96rem',
      },
      backgroundImage: {
        'metal-sweep':
          'linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.55) 45%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0.55) 55%, transparent 80%)',
        'metal-text':
          'linear-gradient(180deg, #FFFFFF 0%, #C7CDD4 42%, #F4F6F8 52%, #8B939C 78%, #C7CDD4 100%)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
        snap: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        glass:
          'inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 0 rgba(0,0,0,0.4), 0 30px 80px -30px rgba(0,0,0,0.9)',
        'glow-ice': '0 0 40px -8px rgba(119,191,255,0.5)',
        'glow-gold': '0 0 40px -8px rgba(203,181,139,0.45)',
      },
      keyframes: {
        sweep: {
          '0%': { transform: 'translateX(-130%) skewX(-18deg)' },
          '100%': { transform: 'translateX(230%) skewX(-18deg)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.9' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
      },
      animation: {
        sweep: 'sweep 1.1s cubic-bezier(0.22,1,0.36,1)',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        pulseRing: 'pulseRing 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
}
