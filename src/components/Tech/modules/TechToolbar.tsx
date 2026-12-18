import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'next-i18next';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';
import { CATEGORIES, type Category } from '../techData';
import type { SortBy, TechFilters } from '../techSearch';

const chip = (active: boolean) =>
  'inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ' +
  (active
    ? 'bg-tertiary text-on-tertiary shadow-md shadow-black/15'
    : 'bg-surface text-quaternary ring-1 ring-line/10 hover:-translate-y-0.5 hover:ring-tertiary');

const countBadge = (active: boolean) =>
  'rounded-full px-1.5 text-xs tabular-nums ' + (active ? 'bg-black/15' : 'bg-line/10 text-muted');

interface TechToolbarProps {
  filters: TechFilters;
  onChange: (next: Partial<TechFilters>) => void;
  counts: Record<Category | 'all', number>;
  favorites: number;
  shown: number;
  total: number;
  error?: string;
}

const TechToolbar = ({ filters, onChange, counts, favorites, shown, total, error }: TechToolbarProps) => {
  const { t } = useTranslation('common');
  const input = useRef<HTMLInputElement>(null);

  // "/" jumps to the search, like on GitHub.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key !== '/' || target.closest('input, textarea, [contenteditable="true"]')) return;
      event.preventDefault();
      input.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleCategory = (category: Category) =>
    onChange({
      categories: filters.categories.includes(category)
        ? filters.categories.filter((c) => c !== category)
        : [...filters.categories, category],
    });

  return (
    <div className="sticky top-[73px] z-20 -mx-4 mt-8 border-b border-line/10 bg-secondary/85 px-4 py-4 backdrop-blur-md md:top-0 md:mx-0 md:rounded-b-2xl">
      <div className="flex items-center gap-2">
        <label className="relative flex-1">
          <span className="sr-only">{t('techPage.search')}</span>
          <MagnifyingGlassIcon
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            ref={input}
            type="text"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
            onKeyDown={(event) => event.key === 'Escape' && onChange({ query: '' })}
            placeholder={t('techPage.search')}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={Boolean(error)}
            className={
              'h-12 w-full rounded-2xl border-0 bg-surface pl-12 pr-24 text-base text-quaternary shadow-sm ring-1 placeholder:text-muted focus:outline-none focus:ring-2 ' +
              (error ? 'ring-red-500 focus:ring-red-500' : 'ring-line/15 focus:ring-tertiary') +
              (filters.regex ? ' font-mono' : '')
            }
          />
          <span className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
            {filters.query && (
              <button
                type="button"
                onClick={() => onChange({ query: '' })}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-line/10 hover:text-quaternary"
                aria-label={t('techPage.clear')}
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onChange({ regex: !filters.regex })}
              aria-pressed={filters.regex}
              title={t('techPage.regex')}
              className={
                'flex h-8 items-center rounded-lg px-2 font-mono text-sm font-bold transition ' +
                (filters.regex ? 'bg-tertiary text-on-tertiary' : 'text-muted hover:bg-line/10 hover:text-quaternary')
              }
            >
              .*
            </button>
          </span>
        </label>
      </div>
      {error && (
        <p className="mt-2 font-mono text-xs text-red-500" role="alert">
          {t('techPage.regexInvalid')}: {error}
        </p>
      )}

      {/* One scrolling row on phones; wraps on wider screens. */}
      <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] md:flex-wrap md:overflow-visible">

        <button type="button" onClick={() => onChange({ categories: [] })} className={chip(filters.categories.length === 0)}>
          {t('techPage.categories.all')}
          <span className={countBadge(filters.categories.length === 0)}>{counts.all}</span>
        </button>
        {CATEGORIES.map((category) => {
          const active = filters.categories.includes(category);
          return (
            <button
              key={category}
              type="button"
              onClick={() => toggleCategory(category)}
              aria-pressed={active}
              className={chip(active)}
            >
              {t(`techPage.categories.${category}`)}
              <span className={countBadge(active)}>{counts[category]}</span>
            </button>
          );
        })}
        <span className="mx-1 h-6 w-px shrink-0 bg-line/15" aria-hidden="true" />
        <button
          type="button"
          onClick={() => onChange({ favoritesOnly: !filters.favoritesOnly })}
          aria-pressed={filters.favoritesOnly}
          className={chip(filters.favoritesOnly)}
        >
          <StarIcon className={'h-4 w-4 ' + (filters.favoritesOnly ? '' : 'text-amber-400')} aria-hidden="true" />
          {t('techPage.favorites')}
          <span className={countBadge(filters.favoritesOnly)}>{favorites}</span>
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 text-sm">
        <p className="text-muted" aria-live="polite">
          {t('techPage.showing', { shown, total })}
        </p>
        <div className="flex rounded-full bg-surface p-1 ring-1 ring-line/10" role="group" aria-label={t('techPage.sort')}>
          {(['years', 'name'] as SortBy[]).map((sortBy) => (
            <button
              key={sortBy}
              type="button"
              onClick={() => onChange({ sortBy })}
              aria-pressed={filters.sortBy === sortBy}
              className={
                'rounded-full px-3 py-1 text-xs font-semibold transition ' +
                (filters.sortBy === sortBy ? 'bg-tertiary text-on-tertiary' : 'text-muted hover:text-quaternary')
              }
            >
              {t(sortBy === 'years' ? 'techPage.sortYears' : 'techPage.sortName')}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechToolbar;
