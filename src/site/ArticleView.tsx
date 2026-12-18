import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import parse from 'html-react-parser';

import store from '../store';
import setCurrentArticle from '../components/articleSingle/modules/setCurrentArticle';
import deleteArticle from '../components/articleSingle/modules/deleteArticle';
import Comments from '../components/articleSingle/modules/Comments';
import isConnected from '../components/utils/isConnected';
import { EMAIL } from './SiteLayout';

interface ArticleViewProps {
  idOrSlug: string | string[];
}

// The article form stores the time in seconds (10 digits), not milliseconds.
const formatDate = (timeStamp: string | undefined, locale?: string) => {
  const value = Number(timeStamp);
  if (!timeStamp || Number.isNaN(value) || value <= 0) return '';
  const ms = value < 1e11 ? value * 1000 : value;
  return new Intl.DateTimeFormat(locale === 'jp' ? 'ja' : locale || 'es', { dateStyle: 'long' }).format(new Date(ms));
};

// Reading styles for the HTML that comes from the editor.
const prose =
  'mt-10 text-[18px] leading-[1.75] text-[#d3d8dd] ' +
  '[&_p]:mt-5 [&_h2]:mt-12 [&_h2]:text-white [&_h3]:mt-10 [&_h3]:text-white [&_h4]:mt-8 [&_h4]:text-white ' +
  '[&_a]:text-[#3fd0d6] [&_a]:underline [&_a]:underline-offset-4 ' +
  '[&_ul]:mt-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-2 ' +
  '[&_img]:my-8 [&_img]:rounded-xl [&_blockquote]:mt-6 [&_blockquote]:border-l-2 [&_blockquote]:border-[#00adb5] [&_blockquote]:pl-4 ' +
  '[&_pre]:mt-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-black/30 [&_pre]:p-4 [&_code]:text-[15px]';

const ArticleView = ({ idOrSlug }: ArticleViewProps) => {
  const { t } = useTranslation('site');
  const { t: tc } = useTranslation('common');
  const { locale } = useRouter();
  const [article, setArticle] = useState(store.getState().currentArticle);
  const [owner, setOwner] = useState(false);

  useEffect(() => {
    setCurrentArticle({ idOrSlug });
    const unsubscribe = store.subscribe(() => setArticle(store.getState().currentArticle));
    return unsubscribe;
  }, [idOrSlug]);

  useEffect(() => {
    isConnected(
      () => undefined,
      (details?: { email?: string }) => setOwner(details?.email === EMAIL),
    );
  }, []);

  if (article?.error === 404) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="text-[32px] font-semibold text-white">{t('article.notFound')}</h1>
        <Link href="/#articulos" className="mt-6 inline-block text-[#3fd0d6] underline underline-offset-4">
          {t('article.back')}
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-12 md:pt-16">
      <Link href="/#articulos" className="text-[15px] text-[#9aa4ae] hover:text-white">
        {t('article.back')}
      </Link>

      {!article?.name ? (
        <p className="mt-10 text-[17px] text-[#9aa4ae]">{t('article.loading')}</p>
      ) : (
        <>
          <Head>
            <title>{`${article.name} · Kenneth Suárez`}</title>
            {article.desc && <meta name="description" content={article.desc} />}
          </Head>
          <p className="mt-10 text-[15px] text-[#9aa4ae]">{formatDate(article.timeStamp, locale)}</p>
          <h1 className="mt-3 text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-white md:text-[46px]">
            {article.name}
          </h1>
          {article.desc && <p className="mt-5 text-[19px] leading-relaxed text-[#c3c9cf]">{article.desc}</p>}
          {article.imgPost && (
            // eslint-disable-next-line @next/next/no-img-element -- the cover comes from Firebase Storage at any size
            <img src={article.imgPost} alt="" className="mt-10 aspect-[16/9] w-full rounded-xl object-cover" />
          )}
          {article.postinHTML && (
            <div id="post" className={`articleBody ${prose}`}>
              {parse(article.postinHTML)}
            </div>
          )}

          {owner && article.id && (
            <div className="mt-12 flex gap-4">
              <Link
                href={'/crear?id=' + article.id}
                className="rounded-lg border border-white/15 px-4 py-2 text-white hover:border-white/40"
              >
                {tc('edit')}
              </Link>
              <button
                onClick={() => article.id && deleteArticle(article.id)}
                className="rounded-lg border border-red-400/40 px-4 py-2 text-red-300 hover:border-red-400"
              >
                Eliminar
              </button>
            </div>
          )}

          {article.id && (
            <div className="mt-16">
              <Comments articleId={article.id} />
            </div>
          )}
        </>
      )}
    </article>
  );
};

export default ArticleView;
