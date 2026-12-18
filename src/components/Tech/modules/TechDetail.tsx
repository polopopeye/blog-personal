import React, { useEffect, useState } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { ArrowTopRightOnSquareIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';
import { useTranslation } from 'next-i18next';
import type { TechItem } from '../techData';
import TechLogo from './TechLogo';

interface TechDetailProps {
  tech: TechItem | null;
  yearsLabel: (years?: string) => string | null;
  onClose: () => void;
}

/** The panel that slides in with everything about one technology. */
const TechDetail = ({ tech, yearsLabel, onClose }: TechDetailProps) => {
  const { t } = useTranslation('common');
  // Keep showing the last one while the panel slides out.
  const [shown, setShown] = useState<TechItem | null>(tech);
  useEffect(() => {
    if (tech) setShown(tech);
  }, [tech]);

  return (
    <Dialog open={Boolean(tech)} onClose={onClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition duration-300 ease-out data-[closed]:opacity-0"
      />
      <div className="fixed inset-0 flex justify-end">
        <DialogPanel
          transition
          className="troll-card flex h-full w-full max-w-md flex-col overflow-y-auto bg-surface text-quaternary shadow-2xl transition duration-300 ease-out data-[closed]:translate-x-full"
        >
          {shown && (
            <>
              <div className="pattern-waves relative flex items-center justify-center bg-band px-8 pb-10 pt-14">
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-quaternary shadow-md transition hover:rotate-90"
                  aria-label={t('techPage.close')}
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
                <span className="tech-pop flex h-40 w-40 items-center justify-center rounded-3xl bg-white shadow-2xl">
                  <TechLogo logo={shown.logo} name={shown.name} size="lg" />
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-6 p-8">
                <div>
                  <DialogTitle className="flex items-center gap-2 text-3xl font-bold tracking-tight">
                    {shown.name}
                    {shown.favorite && (
                      <StarIcon className="h-6 w-6 text-amber-400" aria-label={t('techPage.favorites')} />
                    )}
                  </DialogTitle>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {shown.categories.map((category) => (
                      <span key={category} className="rounded-full bg-tertiary/15 px-3 py-1 text-xs font-semibold text-link">
                        {t(`techPage.categories.${category}`)}
                      </span>
                    ))}
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-3">
                  <div className={'rounded-2xl bg-secondary p-4 ring-1 ring-line/10' + (shown.since ? '' : ' col-span-2')}>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{t('yearsOfExperience')}</dt>
                    <dd className="mt-1 text-2xl font-bold">{yearsLabel(shown.years) ?? '—'}</dd>
                  </div>
                  {shown.since && (
                    <div className="rounded-2xl bg-secondary p-4 ring-1 ring-line/10">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{t('learnedOn')}</dt>
                      <dd className="mt-1 text-2xl font-bold">{shown.since}</dd>
                    </div>
                  )}
                </dl>

                <p className="text-base leading-relaxed">{t(shown.description)}</p>

                {shown.projects && shown.projects.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">{t('personalProjects')}</h3>
                    <ul className="mt-3 flex flex-col gap-2">
                      {shown.projects.map((project) => (
                        <li key={project.href}>
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-between gap-3 rounded-xl bg-secondary px-4 py-3 text-sm font-semibold ring-1 ring-line/10 transition hover:ring-tertiary"
                          >
                            {project.name}
                            <ArrowTopRightOnSquareIcon className="h-4 w-4 text-link transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default TechDetail;
