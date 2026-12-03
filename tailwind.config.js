/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['DM Serif Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['64px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h1': ['40px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'h2': ['28px', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
        'h3': ['20px', { lineHeight: '1.4', letterSpacing: '-0.015em' }],
        'base': ['17px', { lineHeight: '1.6' }],
        'sm': ['14px', { lineHeight: '1.5' }],
        'xs': ['13px', { lineHeight: '1.4' }],
      },
      colors: {
        background: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        text: 'var(--color-text)',
        muted: 'var(--color-muted)',
        border: 'var(--color-border)',
        accent: 'var(--color-accent)',
        buttonText: 'var(--color-button-text)',
        statusNeutral: 'var(--color-status-neutral)',
        // Compatibility fallbacks
        paper: 'var(--color-surface)',
        ink: 'var(--color-text)',
        subtle: 'var(--color-border)',
      },
      letterSpacing: {
        tightest: '-0.02em',
      },
      maxWidth: {
        'prose-editorial': '70ch',
      },
    },
  },
  plugins: [],
}
