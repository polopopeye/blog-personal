import React from 'react';
import Link from 'next/link';
import SiteHead from '../src/site/SiteHead';
import SiteLayout from '../src/site/SiteLayout';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetStaticProps } from 'next';

const NotFoundPage = () => {
  const { t } = useTranslation('site');
  const link = 'text-[17px] text-[#3fd0d6] underline underline-offset-4 hover:text-white';

  return (
    <SiteLayout>
      <SiteHead title={t('seo.notFound')} description={t('notFound.text')} />
      <section className="mx-auto max-w-5xl px-6 py-28">
        <h1 className="text-[36px] font-semibold tracking-tight text-white md:text-[48px]">{t('notFound.title')}</h1>
        <p className="mt-5 text-[18px] text-[#c3c9cf]">{t('notFound.text')}</p>
        <div className="mt-6 flex flex-wrap gap-6">
          <Link href="/" className={link}>
            {t('notFound.home')}
          </Link>
          <Link href="/tech" className={link}>
            {t('nav.stack')}
          </Link>
          <Link href="/cv" className={link}>
            {t('notFound.cv')}
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
};

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale || 'es', ['common', 'site'])),
    },
  };
};

export default NotFoundPage;
