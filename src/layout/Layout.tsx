import { useEffect, useRef, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import store, { type RootState } from '../store';

import Header from './header/Header';

import Sidebar from './sidebar/Sidebar';
import FunnyFloaters from './FunnyFloaters';
import Footer from './footer/Footer';

import SubMenu from './Menu/SubMenu/SubMenu';

import getArticlesList from './../components/articlesList/modules/getArticlesList';
import currentThemeSlice from '../store/slice/currentTheme';
import { applyTheme, isTheme, paintedTheme } from '../components/themeSelector/themes';

import TagManager from 'react-gtm-module';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Keeps the theme on <html> in step with the store. On the first run it
 * adopts the theme the boot script already painted (the one saved from the
 * last visit) instead of overwriting it with the store's default.
 */
const useTheme = () => {
  const currentTheme = useSelector((state: RootState) => state.currentTheme);
  const adopted = useRef(false);

  useEffect(() => {
    if (!adopted.current) {
      adopted.current = true;
      const painted = paintedTheme();
      if (painted && painted !== currentTheme) {
        store.dispatch(currentThemeSlice.actions.setData(painted));
        return;
      }
    }
    if (isTheme(currentTheme)) applyTheme(currentTheme);
  }, [currentTheme]);
};

const Layout = ({ children }: LayoutProps) => {
  const articles = useSelector((state: RootState) => state.articles || []);
  useTheme();

  useEffect(() => {
    if (articles.length === 0) {
      getArticlesList();
    }

    if (typeof window !== 'undefined') {
      TagManager.initialize({ gtmId: 'G-GX77BSZGDV' });
    }
  }, [articles.length]);

  return (
    <>
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-GX77BSZGDV"></script>
      <div
        // Printed it is white: a hair of the theme's dark background showed
        // as a grey line down the right edge of the CV.
        className="pattern-diagonal flex flex-row min-h-screen bg-secondary print:bg-white text-quaternary"
        // "clip" hides the sideways overflow like "hidden" did, but without
        // becoming a scroll box, so sticky bars (the tech filters) still work.
        style={{ overflow: 'clip' }}
      >
        <FunnyFloaters />
        <Sidebar />
        <main className="flex flex-col flex-grow  w-full -ml-64 md:ml-0 print:ml-0 transition-all duration-150 ease-in">
          <Header />
          <SubMenu />
          <div className="flex flex-col flex-grow md:ml-64 md:pr-64 print:ml-0 print:pr-0 w-full">{children}</div>
          <Footer />
        </main>
      </div>
    </>
  );
};

export default Layout;
