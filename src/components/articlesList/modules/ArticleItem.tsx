import Link from 'next/link';
import React, { useState } from 'react';
import { useTranslation } from 'next-i18next';
import { ArrowRightIcon } from '@heroicons/react/24/solid';

import { formatArticleDate } from '../../utils/formatArticleDate';

const ArticleItem = ({ dataPost }) => {
  const { t, i18n } = useTranslation('common');

  const { desc, imgPost, name, slug, timeStamp } = dataPost;
  const date = formatArticleDate(timeStamp, i18n.language);
  // Some articles point to images on other sites that block hotlinking.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      key={slug}
      id={name}
      className="filteredSearch troll-tilt troll-card group relative mb-10 overflow-hidden rounded-3xl bg-band shadow-2xl shadow-black/25 ring-1 ring-line/10 transition duration-300 hover:-translate-y-1"
    >
      <Link
        href={'/' + slug}
        className="relative flex min-h-[26rem] flex-col justify-end rounded-3xl focus:outline-none focus-visible:ring-4 focus-visible:ring-tertiary sm:min-h-[30rem]"
      >
        {imgPost && !imageFailed ? (
          <img
            src={imgPost}
            alt=""
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="pattern-waves absolute inset-0 bg-band" aria-hidden="true" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5" aria-hidden="true" />

        <div className="relative p-6 sm:p-10">
          {date && (
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
              {date}
            </span>
          )}
          <h3 className="mt-4 max-w-3xl font-mono text-3xl font-bold leading-tight text-white sm:text-5xl">{name}</h3>
          {desc && <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{desc}</p>}
          <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-tertiary px-6 py-3 text-sm font-semibold text-on-tertiary shadow-lg shadow-black/30 transition-all group-hover:gap-3">
            {t('moreLink')}
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
};

export default ArticleItem;
