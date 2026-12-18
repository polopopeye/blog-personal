import React from 'react';
import MenuButton from './MenuButton';

import IconsRowSocial from '../modules/IconRowSocial';
import { useTranslation } from 'next-i18next';

/** The menu that opens from the mobile header. */
const HeaderMenu = () => {
  const { t } = useTranslation('common');

  return (
    <nav className="flex flex-col gap-1 pb-2 pt-4">
      <MenuButton nombre={t('articles.title')} link="/" />
      <MenuButton nombre={t('tech.title')} link="/tech/" />
      <MenuButton nombre={t('curriculum.title')} link="/cv/" />
      <div className="mt-2 border-t border-line/10 pt-3">
        <IconsRowSocial />
      </div>
    </nav>
  );
};

export default HeaderMenu;
