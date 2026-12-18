// Shared look for the buttons and drop-down menus in the top band.

export const bandButton =
  'group inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-surface/90 px-4 text-sm font-semibold text-quaternary shadow-lg shadow-black/15 ring-1 ring-line/10 backdrop-blur transition hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-quaternary';

export const bandButtonChevron = 'h-4 w-4 opacity-60 transition-transform duration-200 group-data-[open]:rotate-180';

// Give it a width where it's used (w-44, w-60...).
export const menuPanel =
  'z-50 rounded-2xl bg-surface p-1.5 text-quaternary shadow-2xl shadow-black/25 ring-1 ring-line/10 transition duration-150 ease-out [--anchor-gap:8px] focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0';

export const menuItem =
  'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-quaternary transition-colors data-[focus]:bg-tertiary/15';
