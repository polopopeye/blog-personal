import { ReactNode, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { Geist } from 'next/font/google';
import TagManager from 'react-gtm-module';

import store from '../store';
import getArticlesList from '../components/articlesList/modules/getArticlesList';

// The CV page keeps the old Layout on purpose: this shell is only for the redesigned pages.
const geist = Geist({ subsets: ['latin'], display: 'swap' });

export const EMAIL = 'kenneth7e7a@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/kennethsuarez/';
export const GITHUB = 'https://github.com/polopopeye';
const SITE_CODE = 'https://github.com/polopopeye/blog-personal';

const LOCALES = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'jp', label: 'JP' },
];

interface SiteLayoutProps {
  children: ReactNode;
}

const SiteLayout = ({ children }: SiteLayoutProps) => {
  const { t } = useTranslation('site');
  const router = useRouter();

  useEffect(() => {
    if (store.getState().articles.length === 0) {
      getArticlesList();
    }
    TagManager.initialize({ gtmId: 'G-GX77BSZGDV' });
  }, []);

  const navLink =
    'rounded px-1 py-1 text-[#b9c0c8] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00adb5]';

  return (
    <>
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-GX77BSZGDV"></script>
      {/* theme-dark gives the old components still inside (comments) the colours of the dark theme. */}
      <div className={`${geist.className} theme-dark min-h-screen bg-[#1b2027] text-[#e7e9ec] antialiased`}>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[#00adb5] focus:px-4 focus:py-2 focus:text-[#10151a]"
        >
          {t('skip')}
        </a>

        <header className="border-b border-white/[0.07] bg-[#1b2027]/90 backdrop-blur md:sticky md:top-0 md:z-40">
          {/* Phones: name and languages on the first row, the links below. Wider screens: one row. */}
          <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4">
            <Link href="/" className="mr-auto text-[17px] font-semibold tracking-tight text-white">
              Kenneth Suárez
            </Link>
            <div className="order-3 flex w-full flex-wrap items-center gap-x-5 gap-y-1 text-[15px] md:order-2 md:w-auto">
              <Link href="/#trabajo" className={navLink}>
                {t('nav.work')}
              </Link>
              <Link href="/tech" className={navLink}>
                {t('nav.stack')}
              </Link>
              <Link href="/#articulos" className={navLink}>
                {t('nav.writing')}
              </Link>
              <Link href="/cv" className={navLink}>
                {t('nav.cv')}
              </Link>
            </div>
            <span
              className="order-2 flex items-center gap-1 md:order-3 md:border-l md:border-white/10 md:pl-4"
              aria-label={t('nav.language')}
            >
              {LOCALES.map(({ code, label }) => (
                <Link
                  key={code}
                  href={router.asPath}
                  locale={code}
                  aria-current={router.locale === code ? 'true' : undefined}
                  className={
                    'rounded px-1.5 py-1 text-[13px] font-medium tracking-wide transition-colors ' +
                    (router.locale === code ? 'text-white' : 'text-[#8e98a3] hover:text-white')
                  }
                >
                  {label}
                </Link>
              ))}
            </span>
          </nav>
        </header>

        <main id="contenido">{children}</main>

        <footer className="border-t border-white/[0.07]">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-8 text-[14px] text-[#8e98a3]">
            <span className="mr-auto">© {new Date().getFullYear()} Kenneth Suárez</span>
            <a href={`mailto:${EMAIL}`} className="hover:text-white">
              {EMAIL}
            </a>
            <a href={LINKEDIN} className="hover:text-white" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={GITHUB} className="hover:text-white" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={SITE_CODE} className="hover:text-white" target="_blank" rel="noreferrer">
              {t('footer.code')}
            </a>
          </div>
        </footer>
      </div>
    </>
  );
};

export default SiteLayout;
