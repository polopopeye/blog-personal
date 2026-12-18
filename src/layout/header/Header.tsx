import { Transition } from '@headlessui/react';
import { Bars3Icon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

import profileUrl from '../../images/profile.jpg';
import HeaderMenu from './../Menu/Header/HeaderMenu';
import SearchInput from './modules/SearchInput';

// Pages without articles to search.
const PAGES_WITHOUT_SEARCH = ['/tech', '/cv', '/conectar', '/crear'];

const iconButton =
  'flex h-10 w-10 items-center justify-center rounded-full text-sidebar-text transition hover:bg-line/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary';

const LogoContainer = () => {
  const { t } = useTranslation('common');

  return (
    <a href="/" className="flex min-w-0 flex-row items-center gap-3">
      <img
        src={typeof profileUrl === 'string' ? profileUrl : profileUrl?.src}
        alt="HOT Bro"
        className="troll-spin h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-tertiary ring-offset-2 ring-offset-primary print:hidden"
      />
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-mono text-base font-bold leading-tight text-sidebar-text">Kenneth Suarez</span>
        <span className="truncate text-xs leading-tight text-sidebar-muted">{t('titleDevPosition')}</span>
      </span>
    </a>
  );
};

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const { pathname } = useRouter();

  const hasSearch = !PAGES_WITHOUT_SEARCH.includes(pathname.replace(/\/$/, ''));

  return (
    <>
      {/* Mobile */}
      <header className="md:hidden print:hidden fixed z-30 w-full border-b border-line/10 bg-primary/95 px-4 py-3 shadow-lg shadow-black/10 backdrop-blur">
        <div className="flex items-center gap-2">
          <LogoContainer />

          <div className="ml-auto flex items-center gap-1">
            {hasSearch && (
              <button
                type="button"
                aria-label="Search"
                onClick={() => {
                  setShowSearch((prev) => !prev);
                  setShowMenu(false);
                }}
                className={iconButton}
              >
                <MagnifyingGlassIcon className="h-6 w-6" />
              </button>
            )}

            <button
              type="button"
              aria-label="Menu"
              aria-expanded={showMenu}
              onClick={() => {
                setShowSearch(false);
                setShowMenu((prev) => !prev);
              }}
              className={iconButton}
            >
              {showMenu ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <Transition
          show={showSearch}
          enter="transition-all duration-300"
          enterFrom="max-h-0 opacity-0"
          enterTo="max-h-20 opacity-100"
          leave="transition-all duration-200"
          leaveFrom="max-h-20 opacity-100"
          leaveTo="max-h-0 opacity-0"
        >
          <div className="overflow-hidden pb-1 pt-3">
            <SearchInput />
          </div>
        </Transition>
        <Transition
          show={showMenu}
          enter="transition-all duration-300"
          enterFrom="max-h-0 opacity-0"
          enterTo="max-h-96 opacity-100"
          leave="transition-all duration-200"
          leaveFrom="max-h-96 opacity-100"
          leaveTo="max-h-0 opacity-0"
        >
          <div className="overflow-hidden">
            <HeaderMenu />
          </div>
        </Transition>
      </header>

      {/* Desktop: the search bar that stays on top once the band scrolls away. */}
      {hasSearch && (
        <header className="hidden md:block md:pr-72 md:ml-64 print:hidden w-full fixed z-10 border-b border-line/10 bg-secondary/90 px-6 py-3 shadow-lg shadow-black/10 backdrop-blur">
          <div className="mx-auto max-w-3xl">
            <SearchInput />
          </div>
        </header>
      )}
    </>
  );
};

export default Header;
