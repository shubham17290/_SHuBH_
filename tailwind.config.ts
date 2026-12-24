import type { Config } from 'tailwindcss';

/**
 * Phase 02 — design-token integration.
 *
 * `src/styles/tokens.css` is the single source of truth. This config maps
 * Tailwind utilities onto those CSS variables (RGB channels + <alpha-value>
 * so opacity modifiers like `bg-card/80` keep working), so no colour,
 * radius, shadow or gradient value is duplicated here.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
      colors: {
        background: {
          DEFAULT: 'rgb(var(--color-bg-primary-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--color-bg-secondary-rgb) / <alpha-value>)',
        },
        card: 'rgb(var(--color-bg-card-rgb) / <alpha-value>)',
        crimson: 'rgb(var(--color-crimson-rgb) / <alpha-value>)',
        accent: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        foreground: {
          primary: 'rgb(var(--color-text-primary-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--color-text-secondary-rgb) / <alpha-value>)',
        },
        line: 'rgb(var(--color-border-rgb) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        display: [
          'var(--font-size-display)',
          { lineHeight: 'var(--line-height-display)', letterSpacing: 'var(--letter-spacing-tight)', fontWeight: '600' },
        ],
        h1: [
          'var(--font-size-h1)',
          { lineHeight: 'var(--line-height-heading)', letterSpacing: 'var(--letter-spacing-tight)', fontWeight: '600' },
        ],
        h2: [
          'var(--font-size-h2)',
          { lineHeight: 'var(--line-height-heading)', letterSpacing: 'var(--letter-spacing-tight)', fontWeight: '600' },
        ],
        h3: [
          'var(--font-size-h3)',
          { lineHeight: 'var(--line-height-heading)', fontWeight: '600' },
        ],
        h4: [
          'var(--font-size-h4)',
          { lineHeight: 'var(--line-height-heading)', fontWeight: '600' },
        ],
        'body-lg': ['var(--font-size-body-lg)', { lineHeight: 'var(--line-height-body)' }],
        body: ['var(--font-size-body)', { lineHeight: 'var(--line-height-body)' }],
        'body-sm': ['var(--font-size-body-sm)', { lineHeight: 'var(--line-height-body-sm)' }],
        caption: ['var(--font-size-caption)', { lineHeight: 'var(--line-height-caption)' }],
        overline: [
          'var(--font-size-overline)',
          { lineHeight: '1.4', letterSpacing: 'var(--letter-spacing-overline)', fontWeight: '600' },
        ],
      },
      spacing: {
        'section-sm': 'var(--section-padding-sm)',
        'section-md': 'var(--section-padding-md)',
        'section-lg': 'var(--section-padding-lg)',
        'container-x': 'var(--container-padding-x)',
      },
      borderRadius: {
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
        glow: 'var(--shadow-glow)',
        focus: 'var(--shadow-focus)',
      },
      backgroundImage: {
        ambient: 'var(--gradient-ambient)',
        secondary: 'var(--gradient-secondary)',
        'card-sheen': 'var(--gradient-card-sheen)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease-standard)',
        out: 'var(--ease-out)',
      },
      zIndex: {
        base: 'var(--z-base)',
        raised: 'var(--z-raised)',
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        overlay: 'var(--z-overlay)',
        modal: 'var(--z-modal)',
        toast: 'var(--z-toast)',
        tooltip: 'var(--z-tooltip)',
      },
      maxWidth: {
        'container-sm': 'var(--container-sm)',
        'container-md': 'var(--container-md)',
        'container-lg': 'var(--container-lg)',
        'container-xl': 'var(--container-xl)',
        'container-2xl': 'var(--container-2xl)',
      },
    },
  },
  plugins: [],
} satisfies Config;
