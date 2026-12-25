/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050507',
        obsidian: '#0a0a0f',
        charcoal: '#111118',
        surface: '#16161f',
        crimson: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
          neon: '#ff1f3d',
          glow: '#ff3352',
          deep: '#990f24',
        },
        muted: '#9494a8',
      },
      fontFamily: {
        display: ['"Orbitron"', '"Chakra Petch"', 'sans-serif'],
        heading: ['"Chakra Petch"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      boxShadow: {
        'neon-sm': '0 0 12px rgba(255, 31, 61, 0.35)',
        'neon-md': '0 0 24px rgba(255, 31, 61, 0.45), 0 0 60px rgba(255, 31, 61, 0.15)',
        'neon-lg': '0 0 36px rgba(255, 31, 61, 0.55), 0 0 80px rgba(255, 31, 61, 0.22)',
        'panel': '0 8px 32px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      },
      backgroundImage: {
        'cyber-grid':
          'linear-gradient(to right, rgba(255, 31, 61, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 31, 61, 0.055) 1px, transparent 1px)',
        'radial-crimson':
          'radial-gradient(ellipse at center, rgba(255, 31, 61, 0.18) 0%, rgba(255, 31, 61, 0.05) 35%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
