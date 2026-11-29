import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        altar: {
          navy: '#1B2A4A',
          'navy-light': '#253858',
          'navy-dark': '#141F3A',
          gold: '#C8A951',
          'gold-light': '#D4B86B',
          'gold-dark': '#B09442',
          'gold-vibrant': '#D4A843',
          warm: '#FAF8F5',
          'warm-dark': '#F0ECE4',
          text: '#1A1A2E',
          'text-muted': '#5A5A6E',
          border: '#E8E4DD',
          'border-dark': '#D4CEC5',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        verse: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        'body-base': ['1rem', { lineHeight: '1.65' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(27, 42, 74, 0.08), 0 10px 20px -2px rgba(27, 42, 74, 0.05)',
        'gold': '0 4px 20px -4px rgba(200, 169, 81, 0.4)',
        'card': '0 1px 3px rgba(27, 42, 74, 0.06), 0 4px 12px rgba(27, 42, 74, 0.04)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      transitionDuration: {
        'slow': '400ms',
      },
    },
  },
  plugins: [],
}
export default config