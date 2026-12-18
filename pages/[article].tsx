import React from 'react';
import { useRouter } from 'next/router';
import SiteLayout from '../src/site/SiteLayout';
import ArticleView from '../src/site/ArticleView';
import SiteHead from '../src/site/SiteHead';
import { useTranslation } from 'next-i18next';
import { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

const ArticlePage = () => {
  const router = useRouter();
  const { t } = useTranslation('site');
  const { article } = router.query;

  return (
    <SiteLayout>
      {/* ArticleView replaces the title with the article's name once it loads. */}
      <SiteHead title={t('seo.article')} description={t('hero.title')} />
      {article && <ArticleView idOrSlug={article} />}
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

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking',
  };
}

export default ArticlePage;
