import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { CATEGORIES, TECHS, type Category, type TechItem } from './techData';
import { buildMatcher, filterTechs, type TechFilters } from './techSearch';
import TechToolbar from './modules/TechToolbar';
import TechTile from './modules/TechTile';
import TechDetail from './modules/TechDetail';

const START: TechFilters = { query: '', regex: false, categories: [], favoritesOnly: false, sortBy: 'years' };

const Tech = () => {
  const { t } = useTranslation('common');
  const [filters, setFilters] = useState<TechFilters>(START);
  const [open, setOpen] = useState<TechItem | null>(null);

  const categoryLabel = useCallback((category: Category) => t(`techPage.categories.${category}`), [t]);

  // '1' → "1 year", '< 1' → "< 1 year", anything else → "5 years" / "> 6 years".
  const yearsLabel = useCallback(
    (years?: string) => {
      if (!years) return null;
      if (years === '1') return t('techPage.yearsOne');
      if (years.replace(/\s/g, '') === '<1') return t('techPage.yearsLess');
      return t('techPage.yearsMany', { years: years.replace(/^([<>])\s*/, '$1 ') });
    },
    [t],
  );

  const { matcher, error } = useMemo(() => buildMatcher(filters.query, filters.regex), [filters.query, filters.regex]);

  const shown = useMemo(() => filterTechs(TECHS, filters, matcher, categoryLabel), [filters, matcher, categoryLabel]);

  // How many each chip would show with the current search, so empty ones are obvious.
  const { counts, favorites } = useMemo(() => {
    const searched = filterTechs(TECHS, { ...filters, categories: [] }, matcher, categoryLabel);
    const perCategory = Object.fromEntries(
      CATEGORIES.map((category) => [category, searched.filter((tech) => tech.categories.includes(category)).length]),
    ) as Record<Category, number>;
    return {
      counts: { all: searched.length, ...perCategory },
      favorites: filterTechs(TECHS, { ...filters, favoritesOnly: true }, matcher, categoryLabel).length,
    };
  }, [filters, matcher, categoryLabel]);

  const change = (next: Partial<TechFilters>) => setFilters((current) => ({ ...current, ...next }));

  // Changing a filter or the order deals the cards again; typing doesn't.
  const dealKey = [filters.categories.join(','), filters.favoritesOnly, filters.sortBy].join('|');

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      <header className="tech-header">
        <h1 className="text-4xl font-bold tracking-tight text-quaternary sm:text-5xl">{t('tech.title')}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">{t('techPage.subtitle', { count: TECHS.length })}</p>
      </header>

      <TechToolbar
        filters={filters}
        onChange={change}
        counts={counts}
        favorites={favorites}
        shown={shown.length}
        total={TECHS.length}
        error={error}
      />

      {shown.length > 0 ? (
        <ul key={dealKey} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {shown.map((tech, index) => (
            <TechTile
              key={tech.id}
              tech={tech}
              index={index}
              matcher={matcher}
              yearsLabel={yearsLabel(tech.years) ?? (tech.since ? t('sinceYear', { year: tech.since }) : null)}
              favoriteLabel={t('techPage.favorites')}
              onOpen={setOpen}
            />
          ))}
        </ul>
      ) : (
        <div className="tech-tile-in mt-16 flex flex-col items-center gap-4 text-center">
          <span className="text-6xl" aria-hidden="true">
            🔍
          </span>
          <p className="text-lg text-muted">{t('techPage.empty')}</p>
          <button
            type="button"
            onClick={() => setFilters(START)}
            className="rounded-full bg-tertiary px-5 py-2.5 text-sm font-semibold text-on-tertiary transition hover:-translate-y-0.5"
          >
            {t('techPage.clearFilters')}
          </button>
        </div>
      )}

      <TechDetail tech={open} yearsLabel={yearsLabel} onClose={() => setOpen(null)} />
    </div>
  );
};

export default Tech;
