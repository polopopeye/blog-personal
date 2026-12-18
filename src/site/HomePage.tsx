import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

import store from '../store';
import type { Article } from '../store/slice/articles';
import profile from '../images/profile.jpg';
import { EMAIL, GITHUB, LINKEDIN } from './SiteLayout';

interface MoreItem {
  company: string;
  text: string;
}

const FEATURED = ['betterfly', 'd3a', 'axa'] as const;

const sectionTitle = 'text-[26px] font-semibold tracking-tight text-white md:text-[30px]';
const textLink =
  'underline decoration-[#00adb5]/60 underline-offset-4 transition-colors hover:text-white hover:decoration-[#00adb5]';

const dateLocale = (locale?: string) => (locale === 'jp' ? 'ja' : locale || 'es');

// The article form stores the time in seconds (10 digits), not milliseconds.
const formatDate = (timeStamp: string | undefined, locale?: string) => {
  const value = Number(timeStamp);
  if (!timeStamp || Number.isNaN(value) || value <= 0) return '';
  const ms = value < 1e11 ? value * 1000 : value;
  return new Intl.DateTimeFormat(dateLocale(locale), { year: 'numeric', month: 'long' }).format(new Date(ms));
};

const useArticles = (lang?: string) => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    const read = () =>
      setArticles(
        store
          .getState()
          .articles.filter((article: Article) => article.lang === lang)
          .sort((a: Article, b: Article) => Number(b.timeStamp) - Number(a.timeStamp)),
      );
    read();
    return store.subscribe(read);
  }, [lang]);

  return articles;
};

const HomePage = () => {
  const { t } = useTranslation('site');
  const { locale } = useRouter();
  const articles = useArticles(locale);
  const more = t('work.more', { returnObjects: true }) as MoreItem[];
  const how = t('how.items', { returnObjects: true }) as string[];

  return (
    <>
      {/* The headline gets the whole width (two lines on a laptop); name and photo sit by the buttons. */}
      <section className="mx-auto max-w-5xl px-6 pb-20 pt-14 md:pb-28 md:pt-24">
        <h1 className="text-[36px] font-semibold leading-[1.06] tracking-[-0.025em] text-white md:text-[58px]">
          {t('hero.title')}
        </h1>
        <div className="mt-10 grid items-start gap-10 md:mt-14 md:grid-cols-[1fr_260px] md:gap-14">
          <div>
            <p className="text-[18px] text-white">
              <span className="font-semibold">Kenneth Suárez</span>
              <span className="text-[#9aa4ae]"> · {t('hero.role')}</span>
            </p>
            <p className="mt-4 max-w-[60ch] text-[18px] leading-relaxed text-[#c3c9cf]">{t('hero.sub')}</p>
            <p className="mt-5 text-[16px] font-medium text-[#3fd0d6]">{t('hero.available')}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/cv"
                className="rounded-lg bg-[#00adb5] px-5 py-3 text-[16px] font-semibold text-[#0f1418] transition-colors hover:bg-[#1fc4cb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t('hero.cv')}
              </Link>
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-lg border border-white/15 px-5 py-3 text-[16px] font-semibold text-white transition-colors hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t('hero.email')}
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className={`px-1 text-[16px] text-[#c3c9cf] ${textLink}`}
              >
                LinkedIn
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className={`px-1 text-[16px] text-[#c3c9cf] ${textLink}`}
              >
                GitHub
              </a>
            </div>
          </div>
          {/* The source photo has a thin dark frame: the slight zoom inside the rounded box hides it. */}
          <div className="w-48 overflow-hidden rounded-2xl md:w-full">
            <Image
              src={profile}
              alt={t('hero.photoAlt')}
              priority
              sizes="(min-width: 768px) 260px, 50vw"
              className="w-full scale-[1.04] object-cover"
            />
          </div>
        </div>
      </section>

      <section id="trabajo" className="scroll-mt-20 border-t border-white/[0.07]">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-24">
          <h2 className={sectionTitle}>{t('work.title')}</h2>
          <div className="mt-12 divide-y divide-white/[0.07]">
            {FEATURED.map((key) => (
              <article key={key} className="grid gap-3 py-10 first:pt-0 md:grid-cols-[220px_1fr] md:gap-10">
                <div className="text-[15px] text-[#9aa4ae]">
                  <div className="font-medium text-[#e7e9ec]">{t(`work.${key}.company`)}</div>
                  {key === 'betterfly' && <div className="mt-1">{t('work.betterfly.dates')}</div>}
                </div>
                <div>
                  <h3 className="text-[22px] font-semibold tracking-tight text-white">{t(`work.${key}.name`)}</h3>
                  <p className="mt-3 max-w-[65ch] text-[17px] leading-relaxed text-[#c3c9cf]">
                    {t(`work.${key}.text`)}
                  </p>
                  <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-[#8f99a4]">
                    {t(`work.${key}.detail`)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <h3 className="mt-14 text-[18px] font-semibold text-white">{t('work.moreTitle')}</h3>
          <ul className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {Array.isArray(more) &&
              more.map((item) => (
                <li key={item.company} className="text-[16px] leading-relaxed text-[#c3c9cf]">
                  <span className="block font-medium text-white">{item.company}</span>
                  {item.text}
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#20262e]">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <h2 className="text-[15px] font-medium text-[#3fd0d6]">{t('own.title')}</h2>
          <p className="mt-5 max-w-[22ch] text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:text-[48px]">
            {t('own.trading.name')}
          </p>
          <p className="mt-6 max-w-[62ch] text-[18px] leading-relaxed text-[#c3c9cf]">{t('own.trading.text')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 md:py-24">
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <h2 className={sectionTitle}>{t('how.title')}</h2>
            <ul className="mt-8 space-y-5">
              {Array.isArray(how) &&
                how.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-[#00adb5] pl-4 text-[17px] leading-relaxed text-[#c3c9cf]"
                  >
                    {item}
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h2 className={sectionTitle}>{t('stack.title')}</h2>
            <p className="mt-8 text-[17px] leading-relaxed text-[#c3c9cf]">{t('stack.summary')}</p>
            <Link href="/tech" className={`mt-5 inline-block text-[16px] font-medium text-white ${textLink}`}>
              {t('stack.link')}
            </Link>
          </div>
        </div>
      </section>

      <section id="articulos" className="scroll-mt-20 border-t border-white/[0.07]">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-24">
          <h2 className={sectionTitle}>{t('writing.title')}</h2>
          {articles.length === 0 ? (
            <p className="mt-8 text-[16px] text-[#8f99a4]">{t('writing.empty')}</p>
          ) : (
            <ul className="mt-8 divide-y divide-white/[0.07]">
              {articles.map((article) => (
                <li key={article.id || article.slug} className="py-6 first:pt-0">
                  <Link href={'/' + article.slug} className="group block">
                    <span className="text-[13px] text-[#8f99a4]">{formatDate(article.timeStamp, locale)}</span>
                    <h3 className="mt-1 text-[21px] font-semibold tracking-tight text-white group-hover:text-[#3fd0d6]">
                      {article.name}
                    </h3>
                    {article.desc && (
                      <p className="mt-2 max-w-[65ch] text-[16px] leading-relaxed text-[#c3c9cf]">{article.desc}</p>
                    )}
                    <span className="mt-3 inline-block text-[15px] font-medium text-[#3fd0d6]">
                      {t('writing.read')}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section id="contacto" className="scroll-mt-20 bg-[#20262e]">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-[1fr_auto] md:py-24">
          <div>
            <h2 className={sectionTitle}>{t('contact.title')}</h2>
            <p className="mt-4 text-[17px] text-[#c3c9cf]">{t('contact.text')}</p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-6 inline-block break-all text-[24px] font-semibold text-white underline decoration-[#00adb5] underline-offset-[6px] hover:text-[#3fd0d6] md:text-[30px]"
            >
              {EMAIL}
            </a>
            <div className="mt-6 flex gap-6 text-[16px] text-[#c3c9cf]">
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className={textLink}>
                LinkedIn
              </a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className={textLink}>
                GitHub
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-[16px] font-semibold text-white">{t('contact.cvTitle')}</h3>
            <ul className="mt-4 space-y-2 text-[16px] text-[#c3c9cf]">
              <li>
                <a href="/pdf/es.pdf" className={textLink} download>
                  {t('contact.pdfEs')} (PDF)
                </a>
              </li>
              <li>
                <a href="/pdf/en.pdf" className={textLink} download>
                  {t('contact.pdfEn')} (PDF)
                </a>
              </li>
              <li>
                <a href="/pdf/jp.pdf" className={textLink} download>
                  {t('contact.pdfJp')} (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
