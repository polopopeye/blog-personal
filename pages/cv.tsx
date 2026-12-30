import Layout from '../src/layout/Layout';
import Seo from '../src/components/seo';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import CvHeader from '../src/components/cv/containers/CvHeader';
import ExperienceCard from '../src/components/cv/containers/ExperienceCard';
import TechGrid, { Tech } from '../src/components/cv/containers/TechGrid';
import { GetStaticProps } from 'next';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';

// Years as of December 2026. Bump them here, in one place, on the next update.
const FRONTEND_TECHS: Tech[] = [
  { name: 'TypeScript', years: '5', favorite: true },
  { name: 'React', years: '> 6', favorite: true },
  { name: 'Next.js', years: '5', favorite: true },
  { name: 'Tailwind CSS', years: '5', favorite: true },
  { name: 'Jest / Vitest', years: '5', favorite: true },
  { name: 'React Native', years: '2' },
];

const BACKEND_TECHS: Tech[] = [
  { name: 'Node.js', years: '> 6', favorite: true },
  { name: 'NestJS', years: '5', favorite: true },
  { name: 'AWS', years: '4', favorite: true },
  { name: 'Microservices', years: '> 2', favorite: true },
  { name: 'SST · AWS CDK', years: '2', favorite: true },
  { name: 'Kafka · SQS', years: '> 2' },
  { name: 'SQL · ORM', years: '> 6' },
  { name: 'MongoDB', years: '5' },
  { name: 'Redis', years: '> 3' },
  { name: 'Firebase', years: '5' },
  { name: 'GCP', years: '4' },
  { name: 'Datadog', years: '> 2' },
];

const DEVOPS_AI_TECHS: Tech[] = [
  { name: 'Docker', years: '> 3' },
  { name: 'CI/CD', years: '> 2' },
  { name: 'Terraform', years: '2' },
  { name: 'Pulumi', years: '1' },
  { name: 'Claude Code', since: 2025, favorite: true },
  { name: 'LLM · Agents', since: 2026, favorite: true },
];

interface Job {
  /** A company goes as it is; `titleKey` is for a title that is translated. */
  company?: string;
  titleKey?: string;
  /** Translation key of the month, and the year. 'present' goes without one. */
  from: [string, number];
  to: [string, number?];
  /** Translation keys; the texts live in public/locales. */
  role?: string;
  description: string;
  bullets?: string[];
  reference?: string;
}

const JOBS: Job[] = [
  {
    company: 'Betterfly',
    from: ['april', 2024],
    to: ['december', 2026],
    role: 'job10desc',
    description: 'job10desc1',
    bullets: [
      'job10desc2',
      'job10desc3',
      'job10desc4',
      'job10desc5',
      'job10desc6',
    ],
  },
  {
    titleKey: 'projectsTitle',
    from: ['march', 2024],
    to: ['present'],
    description: 'projectsDesc',
    bullets: ['project1', 'project2'],
  },
  {
    company: 'LambdaLoopers',
    from: ['october', 2023],
    to: ['january', 2024],
    role: 'job9desc',
    description: 'job9desc1',
  },
  {
    company: 'Union Avatars',
    from: ['may', 2023],
    to: ['october', 2023],
    role: 'job8desc',
    description: 'job8desc1',
  },
  {
    company: 'Embat Technologies SL',
    from: ['may', 2022],
    to: ['february', 2023],
    role: 'job7desc',
    description: 'job7desc1',
  },
  {
    company: 'MVST.',
    from: ['february', 2022],
    to: ['may', 2022],
    role: 'job6desc',
    description: 'job6desc1',
  },
  {
    company: 'Amaris Consulting & innovation SL',
    from: ['april', 2021],
    to: ['february', 2022],
    role: 'job5desc',
    description: 'job5desc1',
    reference: 'Ref: Saita Giovanni, Project Manager, +34 695 947 076',
  },
  {
    company: '1d3a SL',
    from: ['march', 2020],
    to: ['december', 2020],
    role: 'job4desc',
    description: 'job4desc1',
    reference:
      'Ref: Joan Carbó Laguna, CTO, +34 607 700 297 - juan.carbo@1d3a.com',
  },
  {
    company: 'Ibermática SA',
    from: ['january', 2020],
    to: ['march', 2020],
    role: 'job3role',
    description: 'job3desc',
    reference: 'Ref: Juan Miguel Barajas, Project Manager +34 606 428 989',
  },
  {
    company: 'Hard Monkey PC Ltd.',
    from: ['january', 2017],
    to: ['january', 2019],
    role: 'job2role',
    description: 'job2desc',
  },
  {
    company: 'Sirastudio SL',
    from: ['january', 2017],
    to: ['december', 2017],
    role: 'job1role',
    description: 'job1desc',
    reference: 'Ref: Marc Torrente Cesteros, CEO +34 616 248 949',
  },
];

const SECTION_TITLE = 'text-xl font-bold tracking-tight text-gray-900';

/** "Transactions: card payments…" with what goes before the colon in bold. */
const Bullet = ({ text }: { text: string }) => {
  const [, head, rest] = /^([^:：]{1,40}[:：])([^]*)$/.exec(text) ?? [
    '',
    '',
    text,
  ];

  return (
    <li>
      <strong className="font-semibold text-gray-900">{head}</strong>
      {rest}
    </li>
  );
};

const Cv = () => {
  const { t } = useTranslation('common');
  const date = ([month, year]: [string, number?]) =>
    [t(month), year].filter(Boolean).join(' ');

  return (
    <Layout>
      <Seo title="Curriculum Vitae" />

      {/* On screen the CV is a sheet of paper over the theme; printed, it fills the page. */}
      <div className="cv-sheet p-5 mx-auto page print:p-0 print:max-w-none md:max-w-letter md:h-letter sm:p-9 md:p-16 bg-white screen:md:my-10 screen:md:w-[calc(100%-4rem)] screen:md:max-w-5xl screen:md:rounded-2xl screen:md:shadow-2xl screen:md:shadow-black/30 screen:md:ring-1 screen:md:ring-line/10">
        <CvHeader />

        <p className="mt-4 text-sm leading-relaxed text-gray-800">
          {t('description1')}
        </p>

        <section className="mt-6 print:mt-4">
          <h2 className={SECTION_TITLE}>{t('techs')}</h2>
          <TechGrid title="Frontend" techs={FRONTEND_TECHS} />
          <TechGrid title="Backend & Cloud" techs={BACKEND_TECHS} />
          <TechGrid title="DevOps & AI" techs={DEVOPS_AI_TECHS} />
          <p className="mt-3 text-sm text-gray-700">
            {t('techSub2')}
            <a
              href="https://kennethsuarez.es/tech/"
              className="font-medium text-teal-700 underline underline-offset-2"
            >
              kennethsuarez.es/tech
            </a>
          </p>
        </section>

        <section className="mt-6 print:mt-4">
          <h2 className={`${SECTION_TITLE} break-after-avoid`}>
            {t('experience')}
          </h2>
          {JOBS.map((job) => (
            <ExperienceCard
              key={job.description}
              title={job.company ?? t(job.titleKey as string)}
              dates={`${date(job.from)} - ${date(job.to)}`}
              role={job.role && t(job.role)}
              description={
                <>
                  <p>{t(job.description)}</p>
                  {job.bullets && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 marker:text-teal-700">
                      {job.bullets.map((key) => (
                        <Bullet key={key} text={t(key)} />
                      ))}
                    </ul>
                  )}
                </>
              }
              referenceSpan={job.reference}
            />
          ))}
        </section>
      </div>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale || 'es', ['common'])),
    },
  };
};

export default Cv;
