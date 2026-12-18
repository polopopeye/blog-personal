import SiteLayout from '../src/site/SiteLayout';
import HomePage from '../src/site/HomePage';
import SiteHead from '../src/site/SiteHead';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetStaticProps } from 'next';

const IndexPage = () => {
  const { t } = useTranslation('site');
  return (
    <SiteLayout>
      <SiteHead title={t('seo.home')} description={t('hero.title') + ' ' + t('hero.sub')} />
      <HomePage />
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

export default IndexPage;
