import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import React, { useRef } from 'react';
import { useTranslation } from 'next-i18next';

function displayResults(searchInput) {
  function searchNormalize(text) {
    const accVocalNormalization = {
      á: 'a',
      é: 'e',
      í: 'i',
      ó: 'o',
      ú: 'u',
      ü: 'u',
      à: 'a',
      è: 'e',
      ì: 'i',
      ò: 'o',
      ù: 'u',
      â: 'a',
      ê: 'e',
      î: 'i',
      ô: 'o',
      û: 'u',
      ä: 'a',
      ë: 'e',
      ï: 'i',
      ö: 'o',
      ç: 'c',
      ñ: 'n',
      z: 's',
      c: 's',
      ß: 's',
    };

    const nextText = text.toLowerCase().replace(/[^\s\d]/g, (x) => {
      let response = x;
      for (let i = 0; i < Object.keys(accVocalNormalization).length; i++) {
        const key = Object.keys(accVocalNormalization)[i];
        if (key === x) {
          response = accVocalNormalization[key];
          break;
        }
      }
      return response;
    });

    return nextText.replace(/\W/gm, '');
  }

  // The home is "/" in Spanish and "/en" or "/jp" in the other languages.
  const isHome = /^\/(?:(?:es|en|jp)\/?)?$/.test(window.location.pathname);

  let classElement = 'filteredSearch';
  const elements = document.getElementsByClassName(classElement);

  if (elements.length > 0) {
    const filter = searchNormalize(searchInput.value);

    if (filter.length === 0 && !isHome) {
      for (let i = 0; i < elements.length; i++) {
        const element = elements[i];
        (element as HTMLElement).style.display = 'none';
      }
      return;
    }

    let numberOfMatches = 0;
    for (let i = 0; i < elements.length; i++) {
      const element = elements[i];
      const txtValue = (element as HTMLElement).innerText;
      if (searchNormalize(txtValue).indexOf(filter) > -1) {
        (element as HTMLElement).style.display = '';
        numberOfMatches++;
      } else {
        (element as HTMLElement).style.display = 'none';
      }
    }

    if (numberOfMatches > 0) {
      document.getElementById('noresultsIndex')!.style.display = 'none';
    } else {
      if (filter.length !== 0) document.getElementById('noresultsIndex')!.style.display = 'block';
    }
  }
}

const SearchInput = () => {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslation('common');

  return (
    <>
      <div className="relative w-full">
        <MagnifyingGlassIcon
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          ref={searchInputRef}
          onKeyUp={() => {
            displayResults(searchInputRef.current);
          }}
          onFocus={() => {
            displayResults(searchInputRef.current);
          }}
          onBlur={() => {
            if (!/^\/(?:(?:es|en|jp)\/?)?$/.test(window.location.pathname)) {
              setTimeout(() => {
                document.getElementById('noresultsIndex')!.style.display = 'none';
                for (let i = 0; i < document.getElementsByClassName('filteredSearch').length; i++) {
                  const itemSearch = document.getElementsByClassName('filteredSearch')[i];
                  (itemSearch as HTMLElement).style.display = 'none';
                }
              }, 500);
            }
          }}
          type="text"
          className="h-11 w-full rounded-full border-0 bg-surface pl-11 pr-4 text-sm text-quaternary shadow-sm ring-1 ring-line/15 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-tertiary sm:text-base"
          placeholder={t('search')}
        />
      </div>
    </>
  );
};

export default SearchInput;
