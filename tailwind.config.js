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
      colors: {
        accent: {
          DEFAULT: 'var(--accent)',
          pressed: 'var(--accent-pressed)',
          soft: 'var(--accent-soft)',
        },
        canvas: {
          page: 'var(--bg-page)',
          card: 'var(--bg-card)',
          elevated: 'var(--bg-elevated)',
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
        md: '11px',
        lg: '18px',
        sheet: '22px',
        pill: '9999px',
      },
      spacing: {
        '4.25': '17px',
      },
      boxShadow: {
        float: '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};