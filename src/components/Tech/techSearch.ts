import type { Category, TechItem } from './techData';

export type SortBy = 'years' | 'name';

export interface TechFilters {
  query: string;
  /** Read the query as a regular expression. "/pattern/flags" is always one. */
  regex: boolean;
  categories: Category[];
  favoritesOnly: boolean;
  sortBy: SortBy;
}

/** A query, ready to test text and to find what to highlight. */
export interface Matcher {
  test: (text: string) => boolean;
  /** [start, end) of every match, to highlight them. */
  ranges: (text: string) => Array<[number, number]>;
}

export type MatcherResult = { matcher: Matcher | null; error?: string };

// "Café" and "cafe" are the same word to the plain search.
const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const regexMatcher = (pattern: RegExp): Matcher => {
  const flags = pattern.flags.replace(/[gy]/g, '');
  const once = new RegExp(pattern.source, flags);
  return {
    test: (text) => once.test(text),
    ranges: (text) => {
      const all = new RegExp(pattern.source, flags + 'g');
      const found: Array<[number, number]> = [];
      for (let m = all.exec(text); m; m = all.exec(text)) {
        // An empty match (^, a*...) would never move forward.
        if (m[0].length === 0) {
          all.lastIndex++;
          continue;
        }
        found.push([m.index, m.index + m[0].length]);
      }
      return found;
    },
  };
};

const plainMatcher = (query: string): Matcher => {
  const needle = fold(query);
  return {
    test: (text) => fold(text).includes(needle),
    ranges: (text) => {
      const haystack = fold(text);
      const found: Array<[number, number]> = [];
      for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, at + needle.length)) {
        found.push([at, at + needle.length]);
      }
      return found;
    },
  };
};

/** No query: no matcher (everything passes). A broken regex: an error to show. */
export const buildMatcher = (query: string, regex: boolean): MatcherResult => {
  const text = query.trim();
  if (!text) return { matcher: null };

  const literal = text.match(/^\/(.+)\/([a-z]*)$/i);
  if (!regex && !literal) return { matcher: plainMatcher(text) };

  try {
    const pattern = literal ? new RegExp(literal[1], literal[2]) : new RegExp(text, 'i');
    return { matcher: regexMatcher(pattern) };
  } catch (error) {
    return { matcher: null, error: (error as Error).message };
  }
};

/** '> 6' → 6.5, '5' → 5, '< 1' → 0.5. Unknown sorts last. */
export const yearsValue = (years?: string): number => {
  if (!years) return -1;
  const value = Number(years.replace(/[^\d.]/g, ''));
  if (!Number.isFinite(value)) return -1;
  if (years.includes('>')) return value + 0.5;
  if (years.includes('<')) return value - 0.5;
  return value;
};

/** What the search looks at: the name, the aliases and the categories (in the page's language too). */
export const searchableText = (tech: TechItem, categoryLabel: (category: Category) => string) => [
  tech.name,
  ...(tech.aliases ?? []),
  ...tech.categories.flatMap((category) => [category, categoryLabel(category)]),
];

export const filterTechs = (
  techs: TechItem[],
  filters: TechFilters,
  matcher: Matcher | null,
  categoryLabel: (category: Category) => string,
): TechItem[] =>
  techs
    .filter((tech) => !filters.favoritesOnly || tech.favorite)
    .filter((tech) => filters.categories.length === 0 || tech.categories.some((c) => filters.categories.includes(c)))
    .filter((tech) => !matcher || searchableText(tech, categoryLabel).some((text) => matcher.test(text)))
    .sort((a, b) =>
      filters.sortBy === 'years'
        ? yearsValue(b.years) - yearsValue(a.years) || a.name.localeCompare(b.name)
        : a.name.localeCompare(b.name),
    );
