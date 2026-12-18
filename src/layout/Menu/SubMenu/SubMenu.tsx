import { ArrowDownTrayIcon } from '@heroicons/react/24/solid';
import React from 'react';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import LanguageSelector from '../../../components/languageSelector/LanguageSelector';
import ThemeSelector from '../../../components/themeSelector/ThemeSelector';

const PDF_BY_LANGUAGE: Record<string, string> = {
  es: '/pdf/es.pdf',
  en: '/pdf/en.pdf',
  jp: '/pdf/jp.pdf',
};

const DownloadPdfBtn = ({ url }: { url: string }) => {
  const { t } = useTranslation('common');

  return (
    <a
      target="_blank"
      rel="noreferrer"
      href={url}
      className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-quaternary px-5 text-sm font-semibold text-secondary shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-surface"
    >
      <ArrowDownTrayIcon className="h-5 w-5" aria-hidden="true" />
      {t('downloadAsPdf')}
    </a>
  );
};

/** The band with the waves: language, theme and, on the CV, the PDF. */
const SubMenu = () => {
  const { i18n } = useTranslation('common');
  const router = useRouter();

  const isCv = router.pathname === '/cv';

  return (
    <div className="pattern-waves band-hue print:hidden bg-band mt-[73px] md:mt-0 md:ml-64 md:pr-64 w-full relative z-20 shadow-[inset_0_-1px_0_rgb(0_0_0/0.08)]">
      <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-7">
        <LanguageSelector />
        <ThemeSelector />
        {isCv && <DownloadPdfBtn url={PDF_BY_LANGUAGE[i18n.language] ?? PDF_BY_LANGUAGE.es} />}
      </div>
    </div>
  );
};

export default SubMenu;
