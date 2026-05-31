/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Mono-first commitment: headlines use mono too
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        // Body sans
        sans: ['"Geist"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Display = mono. No serif anywhere.
        display: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#08080a',
          deep: '#050507',
          surface: '#0f0f14',
          raised: '#15151c',
          line: '#1f1f2a',
          edge: '#2a2a36',
        },
        bone: {
          DEFAULT: '#f4f4f8',
          dim: '#a8a8b4',
          muted: '#5a5a6a',
          deep: '#3a3a48',
        },
        // PRIMARY ACCENT — electric cyan / fiber-optic mint
        volt: {
          DEFAULT: '#00ffaa',
          dim: '#00cc88',
          deep: '#008866',
        },
        // SECONDARY — acid yellow for status / tags
        amber: {
          DEFAULT: '#fde047',
          dim: '#cab017',
        },
        // Danger / hot
        wire: {
          DEFAULT: '#ff3860',
        },
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.4em',
      },
      animation: {
        blink: 'blink 1s steps(2) infinite',
        scan: 'scan 9s linear infinite',
        flicker: 'flicker 7s infinite',
        marquee: 'marquee 50s linear infinite',
        dashes: 'dashes 1.4s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        scan: {
          '0%': { transform: 'translateY(-2vh)' },
          '100%': { transform: 'translateY(102vh)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.985 },
          '52%': { opacity: 1 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        dashes: {
          to: { strokeDashoffset: -20 },
        },
      },
    },
  },
  plugins: [],
}
