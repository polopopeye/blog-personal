import { useTranslation } from 'next-i18next';

interface Tech {
  name: string;
  key: string;
}

// Grouped by how Kenneth uses each one today; the "where" text comes from his CV.
const GROUPS: { id: 'now' | 'also' | 'quality' | 'start'; items: Tech[] }[] = [
  {
    id: 'now',
    items: [
      { name: 'TypeScript', key: 'typescript' },
      { name: 'Node.js', key: 'node' },
      { name: 'React y Next.js', key: 'react' },
      { name: 'AWS serverless', key: 'aws' },
      { name: 'PostgreSQL', key: 'postgres' },
      { name: 'MongoDB', key: 'mongodb' },
      { name: 'Redis', key: 'redis' },
    ],
  },
  {
    id: 'also',
    items: [
      { name: 'Python', key: 'python' },
      { name: 'Rust', key: 'rust' },
      { name: 'Three.js y WebGL', key: 'three' },
      { name: 'GraphQL', key: 'graphql' },
      { name: 'Google Cloud', key: 'gcp' },
      { name: 'Azure', key: 'azure' },
      { name: 'Firebase', key: 'firebase' },
      { name: 'Docker', key: 'docker' },
      { name: 'Tailwind CSS', key: 'tailwind' },
    ],
  },
  {
    id: 'quality',
    items: [
      { name: 'Jest', key: 'jest' },
      { name: 'Storybook', key: 'storybook' },
      { name: 'Datadog', key: 'datadog' },
      { name: 'SonarQube y Trivy', key: 'sonar' },
      { name: 'Cypress', key: 'cypress' },
    ],
  },
  {
    id: 'start',
    items: [
      { name: 'PHP', key: 'php' },
      { name: 'WordPress', key: 'wordpress' },
    ],
  },
];

const TechPage = () => {
  const { t, i18n } = useTranslation('site');
  // "y" joins two names in Spanish; the other languages use "&".
  const join = (name: string) => (i18n.language === 'es' ? name : name.replace(' y ', ' & '));

  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-14 md:pt-20">
      <h1 className="text-[36px] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:text-[48px]">
        {t('tech.title')}
      </h1>
      <p className="mt-5 max-w-[60ch] text-[18px] leading-relaxed text-[#c3c9cf]">{t('tech.intro')}</p>

      {GROUPS.map((group, index) => (
        <section
          key={group.id}
          className={'mt-16 border-t border-white/[0.07] pt-10' + (index === 0 ? ' md:mt-20' : '')}
        >
          <h2
            className={
              'text-[22px] font-semibold tracking-tight md:text-[24px] ' +
              (group.id === 'start' ? 'text-[#9aa4ae]' : 'text-white')
            }
          >
            {t(`tech.groups.${group.id}`)}
          </h2>
          <dl className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2">
            {group.items.map((item) => (
              <div key={item.key}>
                <dt className={'text-[18px] font-semibold ' + (group.id === 'start' ? 'text-[#c3c9cf]' : 'text-white')}>
                  {join(item.name)}
                </dt>
                <dd className="mt-1 text-[16px] leading-relaxed text-[#9aa4ae]">{t(`tech.where.${item.key}`)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
};

export default TechPage;
