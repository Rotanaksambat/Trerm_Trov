import type { Config } from 'tailwindcss';

// Design tokens for "Trov" — grounded in Khmer lacquerware and temple
// gilding rather than a generic SaaS palette. See globals.css for the
// underlying CSS variables and the signature "verdict seal" component.
const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--color-ink)',
        panel: 'var(--color-panel)',
        'panel-border': 'var(--color-panel-border)',
        gold: 'var(--color-gold)',
        'gold-soft': 'var(--color-gold-soft)',
        jade: 'var(--color-jade)',
        brick: 'var(--color-brick)',
        ivory: 'var(--color-ivory)',
        'ivory-dim': 'var(--color-ivory-dim)',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        'display-km': ['var(--font-bayon)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        'body-km': ['var(--font-kantumruy)', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'monospace'],
      },
      backgroundImage: {
        'krama-weave':
          'repeating-linear-gradient(45deg, var(--color-panel-border) 0, var(--color-panel-border) 1px, transparent 1px, transparent 12px)',
      },
      boxShadow: {
        seal: '0 0 0 3px var(--color-gold), 0 8px 24px -8px rgba(201, 162, 39, 0.5)',
      },
    },
  },
  plugins: [],
};

export default config;
