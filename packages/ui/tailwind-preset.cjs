/** Preset compartido de Tailwind para portal y PWA. */
module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: 'var(--fh-bg)',
        panel: 'var(--fh-panel)',
        raised: 'var(--fh-panel-raised)',
        content: 'var(--fh-fg)',
        muted: 'var(--fh-muted)',
        line: 'var(--fh-line)',
        signal: {
          DEFAULT: '#F5A524',
          strong: '#8A5700',
          soft: 'var(--fh-signal-soft)',
        },
        ink: '#0A1220',
        paper: '#F4F7FB',
      },
      fontFamily: {
        sans: ['"Segoe UI Variable"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        display: [
          'Bahnschrift',
          '"DIN Alternate"',
          '"Arial Narrow"',
          '"Segoe UI Variable"',
          'system-ui',
          'sans-serif',
        ],
        mono: ['"Cascadia Code"', 'Consolas', '"Liberation Mono"', 'monospace'],
      },
      boxShadow: {
        panel: '0 24px 80px -40px rgba(3, 10, 22, 0.55)',
        lift: '0 16px 40px -24px rgba(3, 10, 22, 0.45)',
      },
      maxWidth: {
        shell: '88rem',
      },
      letterSpacing: {
        technical: '0.18em',
      },
    },
  },
}
