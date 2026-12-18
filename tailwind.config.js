// Theme colours live in src/styles/global.css as "R G B" variables, so every
// colour below accepts an opacity modifier (bg-primary/80, border-line/10...).
const themeColor = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

module.exports = {
  content: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      screens: {
        print: { raw: 'print' },
        screen: { raw: 'screen' },
      },
      colors: {
        primary: themeColor('primary'),
        secondary: themeColor('secondary'),
        tertiary: themeColor('tertiary'),
        quaternary: themeColor('quaternary'),
        surface: themeColor('surface'),
        muted: themeColor('muted'),
        line: themeColor('line'),
        'on-tertiary': themeColor('on-tertiary'),
        link: themeColor('link'),
        band: themeColor('band'),
        'sidebar-text': themeColor('sidebar-text'),
        'sidebar-muted': themeColor('sidebar-muted'),
        'sidebar-accent': themeColor('sidebar-accent'),
      },
    },
  },

  variants: {
    extend: {},
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/aspect-ratio')],
};
