/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)'],
      },
      fontWeight: {
        display: '350',
        heading: '450',
        ui: '480',
      },
      colors: {
        accent: {
          DEFAULT: 'var(--accent)',
          pressed: 'var(--accent-pressed)',
          periwinkle: 'var(--accent-periwinkle)',
          soft: 'var(--accent-soft)',
        },
        gold: {
          DEFAULT: 'var(--gold)',
        },
        canvas: {
          page: 'var(--bg-page)',
          card: 'var(--bg-card)',
          elevated: 'var(--bg-elevated)',
          track: 'var(--bg-control)',
        },
        ink: {
          primary: 'var(--ink-primary)',
          secondary: 'var(--ink-secondary)',
          tertiary: 'var(--ink-tertiary)',
        },
        status: {
          ok: 'var(--status-ok)',
          'ok-bg': 'var(--status-ok-bg)',
          warn: 'var(--status-warn)',
          'warn-bg': 'var(--status-warn-bg)',
          bad: 'var(--status-bad)',
          'bad-bg': 'var(--status-bad-bg)',
        },
      },
      borderRadius: {
        sm: '8px',
        md: '16px',
        lg: '24px',
        sheet: '24px',
        pill: '9999px',
      },
      boxShadow: {
        float: 'var(--shadow-float)',
      },
    },
  },
  plugins: [],
};