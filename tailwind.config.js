/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF6',
          100: '#F8F3E9',
          200: '#F0E8D8',
          300: '#E4D8C0',
        },
        charcoal: {
          DEFAULT: '#171717',
          soft: '#2A2A2A',
          muted: '#525252',
          light: '#A3A3A3',
        },
        brand: {
          orange: '#FF7043',
          purple: '#8B5CF6',
          cyan: '#22D3EE',
          pink: '#F472B6',
          mint: '#6EE7B7',
          yellow: '#FACC15',
        },
      },
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        wiggle: 'wiggle 2.5s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        marquee: 'marquee 28s linear infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        paper: '0 10px 30px -8px rgba(23, 23, 23, 0.18), 0 2px 8px -2px rgba(23, 23, 23, 0.1)',
        'paper-lg': '0 24px 50px -12px rgba(23, 23, 23, 0.25), 0 4px 12px -4px rgba(23, 23, 23, 0.12)',
        sticker: '0 4px 10px -2px rgba(23, 23, 23, 0.2)',
      },
      backgroundImage: {
        'gradient-coral': 'linear-gradient(120deg, #FF7043 0%, #FF5E7A 55%, #F472B6 100%)',
        'gradient-purple': 'linear-gradient(120deg, #8B5CF6 0%, #3B82F6 100%)',
        'gradient-cyan': 'linear-gradient(120deg, #22D3EE 0%, #8B5CF6 100%)',
        'gradient-sunset': 'linear-gradient(120deg, #F472B6 0%, #FF7043 100%)',
        'gradient-tri': 'linear-gradient(120deg, #8B5CF6 0%, #F472B6 50%, #FF7043 100%)',
      },
    },
  },
  plugins: [],
};
