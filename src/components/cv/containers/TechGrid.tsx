import { useTranslation } from 'next-i18next';

export interface Tech {
  name: string;
  /** Shown as written: '5', '> 6'… */
  years?: string;
  /** The year it started, for what is too new to count in years. */
  since?: number;
  favorite?: boolean;
}

const Star = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-3 w-3 shrink-0 text-teal-700"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" />
  </svg>
);

const TechCard = ({ name, years, since, favorite }: Tech) => {
  const { t } = useTranslation('common');

  return (
    <li
      className={`flex flex-col justify-between rounded-md border px-2 py-1.5 print:py-1 ${
        favorite ? 'border-teal-600/40 bg-teal-50' : 'border-gray-300 bg-white'
      }`}
    >
      <span className="text-sm font-semibold leading-tight tracking-tight text-gray-900">
        {name}
      </span>
      {/* The star goes down here: next to the name, the long ones took two lines. */}
      <span className="mt-1 flex items-center justify-between gap-1 text-xs tabular-nums text-gray-600">
        {since
          ? t('sinceYear', { year: since })
          : `${years} ${t(years === '1' ? 'year' : 'years')}`}
        {favorite && <Star />}
      </span>
    </li>
  );
};

/** One group of technologies. The filled cards with a star are his favourites. */
const TechGrid = ({ title, techs }: { title: string; techs: Tech[] }) => (
  <div className="mt-3 break-inside-avoid print:mt-2">
    <h3 className="mb-1.5 text-sm font-medium text-gray-700 print:mb-1">
      {title}
    </h3>
    <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-6 print:grid-cols-6">
      {techs.map((tech) => (
        <TechCard key={tech.name} {...tech} />
      ))}
    </ul>
  </div>
);

export default TechGrid;
