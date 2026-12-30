import { ReactNode } from 'react';

interface ExperienceCardProps {
  title: string;
  dates: string;
  /** The position. Without it, CV parsers take the one of the reference ("CEO") as yours. */
  role?: string;
  description: ReactNode;
  referenceSpan?: string;
}

/** One job. Printed, it never splits between two pages. */
const ExperienceCard = ({
  title,
  dates,
  role,
  description,
  referenceSpan,
}: ExperienceCardProps) => (
  <article className="mt-4 break-inside-avoid print:mt-1.5 text-sm leading-normal text-gray-700">
    <header className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 className="text-base font-semibold text-gray-900">{title}</h3>
      <p className="tabular-nums text-gray-600">{dates}</p>
    </header>
    {(role || referenceSpan) && (
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        {role && <p className="font-medium text-teal-700">{role}</p>}
        {referenceSpan && (
          <p className="text-xs text-gray-600">{referenceSpan}</p>
        )}
      </div>
    )}
    <div className="mt-0.5 print:mt-0">{description}</div>
  </article>
);

export default ExperienceCard;
