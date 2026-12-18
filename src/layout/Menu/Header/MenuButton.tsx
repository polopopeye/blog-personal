import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

// "/tech/" and "/tech" are the same page.
const normalize = (path: string) => path.replace(/\/+$/, '') || '/';

const MenuButton = ({ link, nombre }: { link: string; nombre: string }) => {
  const router = useRouter();
  const isActive = normalize(router.pathname) === normalize(link);

  return (
    <Link
      href={link}
      aria-current={isActive ? 'page' : undefined}
      className={
        'block rounded-xl px-4 py-3 font-mono text-base transition-colors ' +
        (isActive ? 'bg-tertiary font-semibold text-on-tertiary' : 'text-sidebar-text hover:bg-line/10')
      }
    >
      {nombre}
    </Link>
  );
};

export default MenuButton;
