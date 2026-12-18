import SiteLayout from '../src/site/SiteLayout';
import TechPage from '../src/site/TechPage';
import SiteHead from '../src/site/SiteHead';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetStaticProps } from 'next';

const Tech = () => {
  const { t } = useTranslation('site');

  return (
    <SiteLayout>
      <SiteHead title={t('seo.tech')} description={t('tech.title') + '. ' + t('tech.intro')} />
      <TechPage />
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

export default Tech;
