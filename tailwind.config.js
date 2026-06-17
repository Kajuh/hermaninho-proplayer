/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#04050a',
          900: '#080a12',
          800: '#0d1019',
          700: '#141826',
          600: '#1c2133',
        },
        neon: {
          cyan: '#22d3ee',
          blue: '#3b82f6',
          violet: '#a855f7',
          magenta: '#e93cac',
          lime: '#a3e635',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        heading: ['Rajdhani', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(circle at 50% 0%, rgba(168,85,247,0.18), transparent 60%)',
      },
      boxShadow: {
        neon: '0 0 20px rgba(34,211,238,0.35), 0 0 40px rgba(168,85,247,0.25)',
        'neon-violet': '0 0 24px rgba(168,85,247,0.45)',
        'neon-cyan': '0 0 24px rgba(34,211,238,0.45)',
        card: '0 20px 60px -20px rgba(0,0,0,0.8)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'grid-pan': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'grid-pan': 'grid-pan 8s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
