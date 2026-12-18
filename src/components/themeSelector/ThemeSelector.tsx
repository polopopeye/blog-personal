import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { CheckIcon, ChevronDownIcon, SwatchIcon } from '@heroicons/react/24/solid';
import { useTranslation } from 'next-i18next';
import { useSelector } from 'react-redux';
import store, { type RootState } from '../../store';
import currentThemeSlice from '../../store/slice/currentTheme';
import { bandButton, bandButtonChevron, menuItem, menuPanel } from '../utils/menuStyles';
import { THEMES, startThemeTransition, type ThemeId } from './themes';

const ThemeSelector = () => {
  const { t } = useTranslation('common');
  const current = useSelector((state: RootState) => state.currentTheme);

  const choose = (theme: ThemeId) => {
    if (theme !== store.getState().currentTheme) {
      startThemeTransition();
      store.dispatch(currentThemeSlice.actions.setData(theme));
    }
  };

  return (
    <Menu>
      <MenuButton className={bandButton}>
        <SwatchIcon className="h-5 w-5 text-link" aria-hidden="true" />
        {t('selectTheme')}
        <ChevronDownIcon className={bandButtonChevron} aria-hidden="true" />
      </MenuButton>

      <MenuItems anchor="bottom end" transition className={menuPanel + ' w-60'}>
        {THEMES.map((theme) => (
          <MenuItem key={theme.id}>
            <button type="button" onClick={() => choose(theme.id)} className={menuItem}>
              <span className="flex -space-x-1.5" aria-hidden="true">
                {theme.swatch.map((colour) => (
                  <span
                    key={colour}
                    className="h-5 w-5 rounded-full ring-2 ring-surface"
                    style={{ backgroundColor: colour }}
                  />
                ))}
              </span>
              <span className="flex-1">{t(theme.id)}</span>
              {current === theme.id && <CheckIcon className="h-4 w-4 text-link" aria-label="✓" />}
            </button>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
};

export default ThemeSelector;
