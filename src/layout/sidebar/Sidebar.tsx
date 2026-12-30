import { useTranslation } from 'next-i18next';

import ProfilePicture from './modules/ProfilePicture';

import { globalConstants } from '../../components/utils/globalConsts';

import SidebarMenu from '../Menu/Sidebar/SidebarMenu';

const Sidebar = () => {
  const { t } = useTranslation('common');

  // The positioning classes (w-64, -translate-x-full, md:fixed...) are what
  // the rest of the layout relies on: change colours only. Printed, it goes
  // away and <main> takes the whole sheet (see print:ml-0 in Layout.tsx).
  return (
    <div className="pattern-circuit bg-primary text-sidebar-text border-r border-line/10 shadow-2xl shadow-black/20 print:hidden sidebar w-64 max-w-64 p-2 transform -translate-x-full transition-transform duration-150 ease-in md:translate-x-0 md:h-screen md:fixed">
      <div className="sidebar-header flex flex-col items-center px-4 pb-6 pt-8 text-center">
        <ProfilePicture />
        <h1 className="mt-5 text-xl font-bold leading-tight tracking-tight">{globalConstants.shortName}</h1>
        <p className="mt-1 font-mono text-sm text-sidebar-accent">@{globalConstants.userName.toLowerCase()}</p>
        <p className="mt-1 text-sm text-sidebar-muted">{t('titleDevPosition')}</p>
      </div>
      <div className="sidebar-content border-t border-line/10 px-3 pt-5">
        <SidebarMenu />
      </div>
    </div>
  );
};

export default Sidebar;
