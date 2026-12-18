import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { CheckIcon, ChevronDownIcon, LanguageIcon } from '@heroicons/react/24/solid';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { bandButton, bandButtonChevron, menuItem, menuPanel } from '../utils/menuStyles';

// Each language is shown in its own language.
const LANGUAGES = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
  { code: 'jp', label: '日本語' },
];

const LanguageSelector = () => {
  const { t, i18n } = useTranslation('common');
  const router = useRouter();

  return (
    <Menu>
      <MenuButton className={bandButton}>
        <LanguageIcon className="h-5 w-5 text-link" aria-hidden="true" />
        {t('selectLanguage')}
        <ChevronDownIcon className={bandButtonChevron} aria-hidden="true" />
      </MenuButton>

      <MenuItems anchor="bottom start" transition className={menuPanel + ' w-44'}>
        {LANGUAGES.map(({ code, label }) => (
          <MenuItem key={code}>
            <button
              type="button"
              lang={code === 'jp' ? 'ja' : code}
              onClick={() => router.push(router.pathname, router.asPath, { locale: code })}
              className={menuItem}
            >
              <span className="w-6 text-xs font-bold uppercase text-muted">{code}</span>
              <span className="flex-1">{label}</span>
              {i18n.language === code && <CheckIcon className="h-4 w-4 text-link" aria-label="✓" />}
            </button>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
};

export default LanguageSelector;
