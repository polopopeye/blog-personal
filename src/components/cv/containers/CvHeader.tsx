import { ReactNode } from 'react';
import { useTranslation } from 'next-i18next';

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 shrink-0 text-teal-700"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const CONTACT = [
  {
    label: 'phoneNumberField',
    value: '+34604144510',
    href: 'tel:+34604144510',
    icon: (
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
    ),
  },
  {
    label: 'emailField',
    value: 'kenneth7e7a@gmail.com',
    href: 'mailto:kenneth7e7a@gmail.com',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </>
    ),
  },
  {
    label: 'LinkedInField',
    value: 'linkedin.com/in/kennethsuarez',
    href: 'https://www.linkedin.com/in/kennethsuarez/',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 00-4 0" />
      </>
    ),
  },
  {
    label: 'githubField',
    value: 'github.com/polopopeye',
    href: 'https://github.com/polopopeye',
    icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  },
  {
    label: 'webField',
    value: 'kennethsuarez.es',
    href: 'https://kennethsuarez.es',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
      </>
    ),
  },
];

const LANGUAGES = [
  { name: 'Español', level: 'highLang' },
  { name: 'English', level: 'normalLang' },
  { name: 'Català', level: 'lowLang' },
];

/** Name, position, how to reach him and the languages he speaks. */
const CvHeader = () => {
  const { t } = useTranslation('common');

  return (
    <header className="break-inside-avoid">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">
        Kenneth Suarez Guineart
      </h1>
      <p className="mt-1 text-lg font-medium text-teal-700">
        {t('titleDevPosition')}
      </p>

      <div className="mt-4 grid gap-x-8 gap-y-4 border-y border-gray-300 py-3 sm:grid-cols-[1fr_auto] print:grid-cols-[1fr_auto]">
        <ul className="grid content-start gap-x-6 gap-y-2 text-sm sm:grid-cols-2 print:grid-cols-2 print:gap-y-0.5">
          {CONTACT.map(({ label, value, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={`${t(label)}: ${value}`}
                className="inline-flex items-center gap-2 text-gray-900 hover:text-teal-700"
              >
                <Icon>{icon}</Icon>
                {value}
              </a>
            </li>
          ))}
        </ul>
        <dl
          aria-label={t('LanguagesTittle')}
          className="grid grid-cols-[auto_auto] content-start justify-start gap-x-3 gap-y-0.5 text-sm"
        >
          {LANGUAGES.map(({ name, level }) => (
            <div key={name} className="contents">
              <dt className="font-semibold text-gray-900">{name}</dt>
              <dd className="text-gray-600">{t(level)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
};

export default CvHeader;
