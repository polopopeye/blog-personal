/**
 * The site themes. Their colours are CSS variables in src/styles/global.css;
 * the swatches here only paint the dots in the theme menu.
 */
export const THEMES = [
  { id: 'theme-dark', swatch: ['#0d1117', '#1fb8c1', '#e6edf3'] },
  { id: 'theme-light', swatch: ['#f4f1ea', '#0b7d84', '#1d232a'] },
  { id: 'theme-funny', swatch: ['#fff45c', '#ff4fd8', '#39ff14'] },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];

export const DEFAULT_THEME: ThemeId = 'theme-dark';

const STORAGE_KEY = 'theme';

export const isTheme = (value: unknown): value is ThemeId => THEMES.some((theme) => theme.id === value);

/** The theme painted on <html> right now (set by the boot script or by applyTheme). */
export const paintedTheme = (): ThemeId | undefined =>
  THEMES.find((theme) => document.documentElement.classList.contains(theme.id))?.id;

/** Fades the colours for a moment, so switching theme doesn't flash (global.css). */
export const startThemeTransition = () => {
  const root = document.documentElement;
  root.classList.add('theme-switching');
  window.setTimeout(() => root.classList.remove('theme-switching'), 500);
};

/** Paints the theme on <html> and remembers it for the next visit. */
export const applyTheme = (theme: ThemeId) => {
  const root = document.documentElement;
  THEMES.forEach(({ id }) => root.classList.toggle(id, id === theme));
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode or storage disabled: the theme just won't be remembered.
  }
};

/**
 * Runs in <head> before the first paint, so a saved theme never flashes the
 * default one on reload.
 */
export const themeBootScript = `(function(){var d='${DEFAULT_THEME}';try{var t=localStorage.getItem('${STORAGE_KEY}');var ok=${JSON.stringify(
  THEMES.map((theme) => theme.id),
)};document.documentElement.classList.add(ok.indexOf(t)>-1?t:d)}catch(e){document.documentElement.classList.add(d)}})();`;
