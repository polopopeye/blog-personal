import React, { useEffect, useState } from 'react';
import parse from 'html-react-parser';
import store from '../../store';
import setCurrentArticle from './modules/setCurrentArticle';
import Link from 'next/link';
import getArticlesList from '../articlesList/modules/getArticlesList';
import ArticleNotFound from '../articlesList/modules/ArticleNotFound';
import BodyArticle from './modules/BodyArticle';
import { useTranslation } from 'next-i18next';
import isConnected from '../utils/isConnected';
import deleteArticle from './modules/deleteArticle';
import Comments from './modules/Comments';
import { formatArticleDate } from '../utils/formatArticleDate';

interface GetSingleArticleProps {
  idOrSlug: string | string[];
}

const articlesIn = (language: string) =>
  store
    .getState()
    .articles.filter((art) => art.lang === language)
    .sort((a, b) => Number(b.timeStamp) - Number(a.timeStamp));

const GetSingleArticle = ({ idOrSlug }: GetSingleArticleProps) => {
  const { t, i18n } = useTranslation('common');

  const i18Lang = i18n.language;
  const [article, setArticle] = useState(store.getState().currentArticle);
  const [articles, setArticles] = useState(articlesIn(i18Lang));
  // Some articles point to images on other sites that block hotlinking.
  const [imageFailed, setImageFailed] = useState(false);

  // Load once and follow the store while mounted. (It used to subscribe and
  // fetch the whole list during render, adding a listener on every render.)
  useEffect(() => {
    setImageFailed(false);
    getArticlesList();
    setCurrentArticle({ idOrSlug });

    const unsubscribe = store.subscribe(() => {
      setArticle(store.getState().currentArticle);
      setArticles(articlesIn(i18Lang));
    });
    return () => unsubscribe();
  }, [idOrSlug, i18Lang]);

  const date = formatArticleDate(article?.timeStamp, i18Lang, true);

  // Search results when the search is used from an article.
  const ResultsContainer = () => {
    return (
      <>
        <div
          className="fixed left-0 z-10 w-full top-36 px-4 md:top-20 md:pr-72 md:ml-64"
          onClick={() => {
            for (let i = 0; i < document.getElementsByClassName('filteredSearch').length; i++) {
              const itemSearch = document.getElementsByClassName('filteredSearch')[i];
              (itemSearch as HTMLElement).style.display = 'none';
            }
          }}
        >
          <div className="mx-auto max-w-max rounded-2xl bg-surface">
            <ArticleNotFound />
          </div>
          {articles.map((result, index) => (
            <div
              key={index}
              className="filteredSearch mx-auto mb-2 max-w-3xl rounded-2xl bg-surface p-6 text-quaternary shadow-2xl shadow-black/25 ring-1 ring-line/10"
              style={{ display: 'none' }}
            >
              <Link href={'/' + result.slug} className="block">
                <h4 className="font-mono text-xl font-bold">{result.name}</h4>
                {result.timeStamp && (
                  <p className="mt-1 text-sm text-muted">{formatArticleDate(result.timeStamp, i18Lang, true)}</p>
                )}
                <p className="mt-3 text-sm text-muted">{result.desc}</p>
                <div className="hidden">{result.postinHTML}</div>
              </Link>
            </div>
          ))}
        </div>
      </>
    );
  };

  const [userConnected, setUserConnected] = useState(false);
  const [userDetails, setUserDetails] = useState<{ email?: string } | undefined>(undefined);

  useEffect(() => {
    isConnected(setUserConnected, setUserDetails);
  }, []);

  return (
    <>
      <div className="mx-auto w-full px-4 py-10 sm:px-8 md:max-w-4xl">
        <ResultsContainer />

        {article.error === 404 ? (
          <ArticleNotFound display="block" />
        ) : (
          <>
            {/* Header: the article's image with its title on top, like the cards on the home. */}
            <header className="troll-card relative overflow-hidden rounded-3xl bg-band shadow-2xl shadow-black/25 ring-1 ring-line/10">
              {article.imgPost && !imageFailed ? (
                <img
                  src={article.imgPost}
                  alt=""
                  onError={() => setImageFailed(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="pattern-waves absolute inset-0 bg-band" aria-hidden="true" />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10"
                aria-hidden="true"
              />
              <div className="relative flex min-h-[20rem] flex-col justify-end p-6 sm:min-h-[24rem] sm:p-10">
                {date && (
                  <span className="self-start rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
                    {date}
                  </span>
                )}
                <h1 className="mt-4 font-mono text-3xl font-bold leading-tight text-white sm:text-5xl">
                  {article.name || t('fetching')}
                </h1>
                {article.desc && (
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{article.desc}</p>
                )}
              </div>
            </header>

            {/* Article */}
            {article.postinHTML && (
              <div className="articleBody troll-card mt-8 rounded-3xl bg-surface p-6 text-quaternary shadow-xl shadow-black/10 ring-1 ring-line/10 sm:p-10">
                <BodyArticle postinHTML={parse(article.postinHTML)} />
              </div>
            )}
            {userConnected && userDetails?.email === 'kenneth7e7a@gmail.com' && (
              <div className="mt-6 flex w-full gap-3">
                <Link
                  href={'/crear?id=' + article.id}
                  className="rounded-full bg-tertiary px-5 py-2 text-sm font-semibold text-on-tertiary transition hover:opacity-90"
                >
                  {t('edit')}
                </Link>
                <button
                  onClick={() => article.id && deleteArticle(article.id)}
                  className="rounded-full px-5 py-2 text-sm font-semibold text-red-500 ring-1 ring-red-500/60 transition hover:bg-red-500 hover:text-white"
                >
                  Eliminar
                </button>
              </div>
            )}

            {article.id && <Comments articleId={article.id} />}
          </>
        )}
      </div>
    </>
  );
};

export default GetSingleArticle;
