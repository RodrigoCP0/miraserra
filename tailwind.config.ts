import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      ink: '#FFD523',
      'ink-2': '#FFFFFF',
      line: 'rgba(35,31,32,0.32)',
      sun: '#231F20',
      paper: '#231F20',
      fog: '#231F20',
      mute: 'rgba(35,31,32,0.82)',
    },
    fontFamily: {
      display: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    fontSize: {
      caption: ['0.875rem', { lineHeight: '1.5' }],
      eyebrow: ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.14em', fontWeight: '600' }],
      ui: ['1rem', { lineHeight: '1.5' }],
      body: ['1.0625rem', { lineHeight: '1.6' }],
      lead: ['1.328rem', { lineHeight: '1.5' }],
      h3: ['1.5rem', { lineHeight: '1.25', fontWeight: '700' }],
      stat: ['clamp(2.5rem, 5vw, 3.5rem)', { lineHeight: '1', letterSpacing: '-0.02em', fontWeight: '800' }],
      h2: ['clamp(2rem, 4.5vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '800' }],
      display: ['clamp(3rem, 7.4vw, 7rem)', { lineHeight: '1.04', letterSpacing: '-0.02em', fontWeight: '800' }],
    },
    spacing: {
      0: '0',
      px: '1px',
      0.5: '4px',
      1: '8px',
      2: '16px',
      3: '24px',
      4: '32px',
      6: '48px',
      8: '64px',
      12: '96px',
      16: '128px',
    },
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {
      maxWidth: { content: '1280px', prose: '65ch' },
    },
  },
} satisfies Config
