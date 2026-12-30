module.exports = {
  // In dev, a change in public/locales shows up without restarting the server.
  reloadOnPrerender: process.env.NODE_ENV === 'development',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'jp'],
  },
  react: {
    useSuspense: false,
  },
};