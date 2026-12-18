import { Dialog } from '@headlessui/react';
import React, { useState } from 'react';
import { useTranslation } from 'next-i18next';
import store from '../../../store';
import modalsSlice from '../../../store/slice/modals';

const SideOver = () => {
  const { t } = useTranslation('common');

  const [open, setOpen] = useState(store.getState().modals.techSideOver);
  const [techSideOver, setTechSideOver] = useState(store.getState().modals.techSideOverData);

  store.subscribe(() => {
    setOpen(store.getState().modals.techSideOver);
    setTechSideOver(store.getState().modals.techSideOverData);
  });

  return (
    <>
      <Dialog
        as="div"
        className="fixed inset-0 overflow-hidden"
        onClose={() => {
          store.dispatch(modalsSlice.actions.techSideOver(false));
        }}
        open={open}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />

          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <div className="pointer-events-auto ">
              <div className="flex h-full flex-col overflow-y-auto bg-surface py-6 text-quaternary shadow-2xl">
                <div className="px-4 ">
                  <div className="flex items-start justify-between">
                    <div className="ml-3 flex h-7 items-center"></div>
                  </div>
                </div>
                <div className="relative mt-6 flex-1 px-4 sm:px-6">
                  {/* Replace with your content */}
                  <aside className="w-72 lg:w-96 bg-surface p-8 overflow-y-auto">
                    <div className="pb-16 space-y-6">
                      <div>
                        <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-white p-8 ring-1 ring-line/10">
                          <img src={techSideOver.source} alt="" className="max-h-full max-w-full object-contain" />
                        </div>
                        <div className="mt-4 flex items-start justify-between">
                          <div>
                            <h2 className="text-lg font-medium text-quaternary">{techSideOver.name}</h2>
                            <p className="text-sm font-medium text-muted">{techSideOver.size}</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="py-3 flex justify-between text-sm font-medium">
                          <dt className="text-muted">{t('yearsOfExperience')}</dt>
                          <dd className="text-quaternary">{techSideOver.years}</dd>
                        </div>
                        <div className="py-3 flex justify-between text-sm font-medium">
                          <dt className="text-muted">{t('learnedOn')}</dt>
                          <dd className="text-quaternary">{techSideOver.date}</dd>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-medium text-quaternary">{t('descriptionField')}</h3>
                        <div className="mt-2 flex items-center justify-between">
                          <p className="text-sm leading-relaxed text-quaternary">{techSideOver.description}</p>
                        </div>
                      </div>
                      {techSideOver.sharedWith && (
                        <div>
                          <h3 className="font-medium text-quaternary">{t('personalProjects')}</h3>
                          <ul role="list" className="mt-2 border-t border-b border-line/10 divide-y divide-line/10">
                            {techSideOver.sharedWith?.map((project, i) => (
                              <li key={i} className="py-3 flex justify-between items-center">
                                <div className="flex items-center">
                                  <p className="ml-4 text-sm font-medium text-quaternary">{project.name}</p>
                                </div>
                                <a
                                  href={project.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  type="button"
                                  className="ml-6 rounded-full bg-tertiary/15 px-3 py-1 text-sm font-semibold text-link transition hover:bg-tertiary hover:text-on-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                                >
                                  Go to
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </aside>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default SideOver;
