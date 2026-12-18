import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import type { TechItem } from '../techData';
import type { Matcher } from '../techSearch';
import { yearsValue } from '../techSearch';
import TechLogo from './TechLogo';

/** The name with what the search matched marked. */
const Highlighted = ({ text, matcher }: { text: string; matcher: Matcher | null }) => {
  const ranges = matcher ? matcher.ranges(text) : [];
  if (ranges.length === 0) return <>{text}</>;

  const parts: React.ReactNode[] = [];
  let at = 0;
  ranges.forEach(([start, end], i) => {
    if (start > at) parts.push(text.slice(at, start));
    parts.push(
      <mark key={i} className="rounded bg-tertiary/30 px-0.5 text-inherit">
        {text.slice(start, end)}
      </mark>,
    );
    at = end;
  });
  if (at < text.length) parts.push(text.slice(at));
  return <>{parts}</>;
};

// The card leans towards the mouse; touch screens and "reduce motion" skip it.
const lean = (event: React.PointerEvent<HTMLButtonElement>) => {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  card.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
  card.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
  card.style.setProperty('--mx', `${x * 100}%`);
  card.style.setProperty('--my', `${y * 100}%`);
};

const straighten = (event: React.PointerEvent<HTMLButtonElement>) => {
  event.currentTarget.style.setProperty('--rx', '0deg');
  event.currentTarget.style.setProperty('--ry', '0deg');
};

interface TechTileProps {
  tech: TechItem;
  index: number;
  matcher: Matcher | null;
  yearsLabel: string | null;
  favoriteLabel: string;
  onOpen: (tech: TechItem) => void;
}

const TechTile = ({ tech, index, matcher, yearsLabel, favoriteLabel, onOpen }: TechTileProps) => {
  // 10 years fill the bar.
  const fill = Math.max(0, Math.min(yearsValue(tech.years) / 10, 1)) * 100;

  return (
    // --d staggers the entrance; the years bar fills a moment after its card.
    <li className="tech-tile-in" style={{ '--d': `${Math.min(index * 28, 700)}ms` } as React.CSSProperties}>
      <div className="troll-tilt h-full">
        <button
          type="button"
          onClick={() => onOpen(tech)}
          onPointerMove={lean}
          onPointerLeave={straighten}
          className="tech-tile troll-card group relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-surface text-left shadow-lg shadow-black/10 ring-1 ring-line/10 transition-shadow duration-300 hover:shadow-2xl hover:ring-2 hover:ring-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
        >
          <span className="tech-glare" aria-hidden="true" />
          {tech.favorite && (
            <StarIcon className="tech-star absolute right-3 top-3 z-10 h-5 w-5 text-amber-400 drop-shadow" aria-label={favoriteLabel} />
          )}
          <span className="flex h-32 items-center justify-center bg-white p-5">
            <span className="transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110">
              <TechLogo logo={tech.logo} name={tech.name} />
            </span>
          </span>
          <span className="flex flex-1 flex-col gap-2 border-t border-line/10 px-4 pb-4 pt-3">
            <span className="truncate font-semibold text-quaternary">
              <Highlighted text={tech.name} matcher={matcher} />
            </span>
            <span className="text-xs font-medium text-muted">{yearsLabel ?? '—'}</span>
            <span className="h-1.5 w-full overflow-hidden rounded-full bg-line/10" aria-hidden="true">
              {fill > 0 && <span className="tech-years-bar block h-full rounded-full bg-tertiary" style={{ width: `${fill}%` }} />}
            </span>
          </span>
        </button>
      </div>
    </li>
  );
};

export default TechTile;
