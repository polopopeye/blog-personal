import React from 'react';
import { useTranslation } from 'next-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const { t } = useTranslation('common');
  return (
    <footer className="footer pattern-waves band-hue select-none bg-band text-on-tertiary print:hidden md:ml-64 md:pr-64 w-full">
      <div className="footer-content flex flex-col items-center justify-center gap-3 px-4 py-6 text-sm sm:flex-row">
        <span role="img" aria-label="Hot bro" className="font-semibold">
          {t('developed')} 🥵🥵🥵
        </span>
        <a
          className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 font-semibold text-quaternary shadow-md shadow-black/15 transition hover:-translate-y-0.5"
          href="https://github.com/polopopeye/blog-personal"
          target="_blank"
          rel="noreferrer"
        >
          <FontAwesomeIcon icon={faGithub} />
          {t('lookCode')}
        </a>
      </div>
    </footer>
  );
};

export default Footer;
