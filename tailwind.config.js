/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  // Classes are also set from JavaScript strings inside index.html, so scan the whole file
  content: ['./index.html'],
  // Light by default; the `dark` class on <html> (set by the theme toggle) enables dark mode
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', ...defaultTheme.fontFamily.sans],
        mono: ['"Geist Mono"', ...defaultTheme.fontFamily.mono],
      },
      colors: {
        page: token('page'),
        panel: token('panel'),
        sunken: token('sunken'),
        control: { DEFAULT: token('control'), hover: token('control-hover') },
        line: { DEFAULT: token('line'), strong: token('line-strong') },
        fg: { DEFAULT: token('fg'), soft: token('fg-soft') },
        muted: token('muted'),
        subtle: token('subtle'),
        'on-accent': token('on-accent'),
        accent: {
          DEFAULT: token('accent'),
          hover: token('accent-hover'),
          fg: token('accent-fg'),
          soft: token('accent-soft'),
          2: token('accent-2'),
        },
      },
    },
  },
  plugins: [],
};
