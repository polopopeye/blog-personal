import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

// "/tech/" and "/tech" are the same page.
const normalize = (path: string) => path.replace(/\/+$/, '') || '/';

const BottonCreator = ({ data }) => {
  const { link, classN, classNActive, nombre, iconD } = data;
  const router = useRouter();
  // An article (/[article]) belongs to the Articles item.
  const isActive = normalize(router.pathname) === normalize(link) || (link === '/' && router.pathname === '/[article]');

  return (
    <li className="my-0.5" key={nombre}>
      <Link href={link} className={isActive ? classNActive : classN} aria-current={isActive ? 'page' : undefined}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconD} />
        </svg>
        <span>{nombre}</span>
      </Link>
    </li>
  );
};

export default BottonCreator;
