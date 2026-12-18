/**
 * Articles store their date in seconds (10 digits); older ones may use
 * milliseconds. Read as milliseconds, seconds show up as January 1970.
 */
export const formatArticleDate = (timeStamp: unknown, language: string, withDay = false): string | null => {
  const value = Number(timeStamp);
  if (!Number.isFinite(value) || value <= 0) return null;

  const date = new Date(value < 1e11 ? value * 1000 : value);
  const locale = language === 'jp' ? 'ja' : language;

  return new Intl.DateTimeFormat(
    locale,
    withDay ? { day: 'numeric', month: 'long', year: 'numeric' } : { month: 'long', year: 'numeric' },
  ).format(date);
};
