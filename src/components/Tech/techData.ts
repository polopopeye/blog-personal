import type { ComponentType, SVGProps } from 'react';
import type { StaticImageData } from 'next/image';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faAws,
  faDocker,
  faGitAlt,
  faHtml5,
  faJs,
  faMicrosoft,
  faPhp,
  faPython,
  faReact,
} from '@fortawesome/free-brands-svg-icons';
import {
  ArrowPathIcon,
  ChatBubbleLeftRightIcon,
  CircleStackIcon,
  CpuChipIcon,
  CubeTransparentIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

import angularLogo from '../../images/icons/tech/angular.png';
import bootstrapLogo from '../../images/icons/tech/bootstrap.png';
import cloudflareLogo from '../../images/icons/tech/cloudflare.png';
import codeigniterLogo from '../../images/icons/tech/codeigniter.png';
import cypressLogo from '../../images/icons/tech/cypress.png';
import firebaseLogo from '../../images/icons/tech/firebase.png';
import gatsbyLogo from '../../images/icons/tech/gatsby.png';
import golangLogo from '../../images/icons/tech/golang.png';
import googleCloudLogo from '../../images/icons/tech/googleCloud.jpg';
import herokuLogo from '../../images/icons/tech/heroku.jpg';
import jestLogo from '../../images/icons/tech/jest.png';
import laravelLogo from '../../images/icons/tech/laravel.png';
import mongodbLogo from '../../images/icons/tech/mongodb.png';
import mysqlLogo from '../../images/icons/tech/mysql.png';
import nestjsLogo from '../../images/icons/tech/nestjs.png';
import nextjsLogo from '../../images/icons/tech/nextjs.png';
import nodejsLogo from '../../images/icons/tech/nodejs.png';
import reactLogo from '../../images/icons/tech/react.png';
import sanityLogo from '../../images/icons/tech/sanityjs.png';
import tailwindLogo from '../../images/icons/tech/tailwind.png';
import tensorflowLogo from '../../images/icons/tech/tensorflowjs.png';
import threejsLogo from '../../images/icons/tech/threejs.png';
import typescriptLogo from '../../images/icons/tech/typescript.png';
import webglLogo from '../../images/icons/tech/webgl.png';
import wordpressLogo from '../../images/icons/tech/wordpress.png';

export const CATEGORIES = ['frontend', 'backend', 'cloud', 'data', 'testing', 'mobile', 'ai', 'tools'] as const;
export type Category = (typeof CATEGORIES)[number];

/** A logo file, a brand icon, a UI icon, or (for brands without one here) a badge with their initials. */
export type TechLogo =
  | { kind: 'image'; src: StaticImageData | string }
  | { kind: 'brand'; icon: IconDefinition; color: string }
  | { kind: 'icon'; icon: ComponentType<SVGProps<SVGSVGElement>>; color: string }
  | { kind: 'badge'; text: string; color: string };

export interface TechProject {
  name: string;
  href: string;
}

export interface TechItem {
  id: string;
  name: string;
  categories: Category[];
  /** Years of experience as the CV writes them: '5', '> 6', '< 1'. Missing = not set yet. */
  years?: string;
  /** When I started with it. */
  since?: string;
  /** Marked with a star on the CV. */
  favorite?: boolean;
  logo: TechLogo;
  /** Translation key (common.json) of the description. */
  description: string;
  /** Other words the search understands (js, iac, sql...). */
  aliases?: string[];
  projects?: TechProject[];
}

const BLOG: TechProject = { name: 'My personal Blog', href: 'https://kennethsuarez.es/' };
const STONKS: TechProject = { name: 'Stonks Bot Project Front End', href: 'https://stonksbot-344e2.web.app/' };
const EUCALYPTO: TechProject = { name: 'Eucalypto Group', href: 'https://eucalyptogroup.com/' };
const AI_ARTI: TechProject = { name: 'AI Arti', href: 'https://github.com/polopopeye/AIArti.com' };
const LOT_OF_NEWS: TechProject = { name: 'Lot Of news', href: 'https://github.com/polopopeye/lotofnews.com' };

const image = (src: StaticImageData | string): TechLogo => ({ kind: 'image', src });

/*
 * Years: the ones that are on the CV (pages/cv.tsx) are copied from there, so
 * both say the same; the jobs' dates on the CV give the rest. Update them
 * together.
 */
export const TECHS: TechItem[] = [
  // Frontend
  {
    id: 'typescript',
    name: 'TypeScript',
    categories: ['frontend', 'backend'],
    years: '5',
    since: '2020',
    favorite: true,
    logo: image(typescriptLogo),
    description: 'typescript',
    aliases: ['ts'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    categories: ['frontend', 'backend'],
    years: '> 6',
    favorite: false,
    logo: { kind: 'brand', icon: faJs, color: '#E8C900' },
    description: 'techDesc.javascript',
    aliases: ['js', 'es6', 'ecmascript'],
  },
  {
    id: 'react',
    name: 'React',
    categories: ['frontend'],
    years: '> 6',
    since: '30/10/2016',
    favorite: true,
    logo: image(reactLogo),
    description: 'react',
    aliases: ['reactjs', 'jsx', 'hooks'],
    projects: [BLOG, STONKS, EUCALYPTO],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    categories: ['frontend', 'backend'],
    years: '5',
    since: '2016',
    favorite: true,
    logo: image(nextjsLogo),
    description: 'nextjs',
    aliases: ['next', 'ssr'],
    projects: [EUCALYPTO],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    categories: ['frontend'],
    years: '5',
    since: '2019',
    favorite: true,
    logo: image(tailwindLogo),
    description: 'tailwind',
    aliases: ['css'],
    projects: [BLOG, EUCALYPTO],
  },
  {
    id: 'html-css',
    name: 'HTML · CSS',
    categories: ['frontend'],
    years: '> 8',
    logo: { kind: 'brand', icon: faHtml5, color: '#E34F26' },
    description: 'techDesc.htmlCss',
    aliases: ['html', 'css', 'html5', 'css3', 'responsive'],
  },
  {
    id: 'react-native',
    name: 'React Native',
    categories: ['mobile', 'frontend'],
    years: '2',
    logo: { kind: 'brand', icon: faReact, color: '#1FA8D4' },
    description: 'techDesc.reactNative',
    aliases: ['ios', 'android', 'app', 'mobile', 'movil'],
  },
  {
    id: 'storybook',
    name: 'Storybook',
    categories: ['frontend', 'testing'],
    years: '< 1',
    logo: { kind: 'badge', text: 'Sb', color: '#FF4785' },
    description: 'techDesc.storybook',
    aliases: ['components', 'ui', 'design system'],
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    categories: ['frontend'],
    years: '> 4',
    since: '2016',
    logo: image(bootstrapLogo),
    description: 'bootstrap',
    aliases: ['css'],
    projects: [STONKS],
  },
  {
    id: 'angularjs',
    name: 'AngularJS',
    categories: ['frontend'],
    years: '1',
    since: '2020',
    logo: image(angularLogo),
    description: 'angular',
    aliases: ['angular'],
  },
  {
    id: 'gatsby',
    name: 'Gatsby',
    categories: ['frontend'],
    years: '3',
    since: '2020',
    logo: image(gatsbyLogo),
    description: 'gatsby',
    aliases: ['ssg', 'static'],
    projects: [BLOG],
  },
  {
    id: 'threejs',
    name: 'Three.js',
    categories: ['frontend'],
    years: '> 4',
    since: '2016',
    logo: image(threejsLogo),
    description: 'threejs',
    aliases: ['3d', 'webgl'],
  },
  {
    id: 'webgl',
    name: 'WebGL',
    categories: ['frontend'],
    years: '> 4',
    since: '2016',
    logo: image(webglLogo),
    description: 'webgl',
    aliases: ['3d', 'shaders'],
  },
  {
    id: 'tensorflowjs',
    name: 'TensorFlow.js',
    categories: ['frontend', 'ai'],
    years: '> 4',
    since: '2016',
    logo: image(tensorflowLogo),
    description: 'tensorflowjs',
    aliases: ['ai', 'ia', 'ml', 'machine learning'],
    projects: [AI_ARTI],
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    categories: ['backend'],
    years: '> 6',
    since: '2016',
    favorite: true,
    logo: image(nodejsLogo),
    description: 'nodejs',
    aliases: ['node', 'js', 'express'],
    projects: [BLOG, STONKS, EUCALYPTO, AI_ARTI],
  },
  {
    id: 'nestjs',
    name: 'NestJS',
    categories: ['backend'],
    years: '5',
    since: '2016',
    favorite: true,
    logo: image(nestjsLogo),
    description: 'nestjs',
    aliases: ['nest'],
    projects: [EUCALYPTO],
  },
  {
    id: 'microservices',
    name: 'Microservices',
    categories: ['backend', 'cloud'],
    years: '> 2',
    favorite: true,
    logo: { kind: 'icon', icon: CubeTransparentIcon, color: '#1FB8C1' },
    description: 'techDesc.microservices',
    aliases: ['microservicios', 'event-driven', 'serverless', 'sns', 'sqs'],
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    categories: ['backend'],
    years: '< 1',
    logo: { kind: 'badge', text: 'GQL', color: '#E10098' },
    description: 'techDesc.graphql',
    aliases: ['api', 'gql'],
  },
  {
    id: 'strapi',
    name: 'Strapi',
    categories: ['backend'],
    years: '< 1',
    logo: { kind: 'badge', text: 'St', color: '#4945FF' },
    description: 'techDesc.strapi',
    aliases: ['cms', 'headless'],
  },
  {
    id: 'nlpjs',
    name: 'NLP.js',
    categories: ['backend', 'ai'],
    years: '< 1',
    logo: { kind: 'icon', icon: ChatBubbleLeftRightIcon, color: '#0EA5E9' },
    description: 'techDesc.nlpjs',
    aliases: ['ai', 'ia', 'chatbots', 'nlp'],
  },
  {
    id: 'python',
    name: 'Python',
    categories: ['backend'],
    years: '< 1',
    logo: { kind: 'brand', icon: faPython, color: '#3776AB' },
    description: 'techDesc.python',
    aliases: ['py'],
  },
  {
    id: 'go',
    name: 'Go',
    categories: ['backend'],
    years: '2',
    since: '2020',
    logo: image(golangLogo),
    description: 'golang',
    aliases: ['golang'],
  },
  {
    id: 'php',
    name: 'PHP',
    categories: ['backend'],
    years: '> 4',
    logo: { kind: 'brand', icon: faPhp, color: '#777BB4' },
    description: 'techDesc.php',
    aliases: ['laravel', 'codeigniter', 'wordpress', 'prestashop'],
  },
  {
    id: 'laravel',
    name: 'Laravel',
    categories: ['backend'],
    years: '3',
    since: '2020',
    logo: image(laravelLogo),
    description: 'laravel',
    aliases: ['php'],
  },
  {
    id: 'codeigniter',
    name: 'CodeIgniter',
    categories: ['backend'],
    years: '> 4',
    since: '2016',
    logo: image(codeigniterLogo),
    description: 'codeigniter',
    aliases: ['php'],
    projects: [EUCALYPTO],
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    categories: ['backend'],
    years: '> 4',
    since: '2016',
    logo: image(wordpressLogo),
    description: 'wordpress',
    aliases: ['cms', 'php'],
  },
  {
    id: 'prestashop',
    name: 'PrestaShop',
    categories: ['backend'],
    years: '1',
    logo: { kind: 'badge', text: 'Ps', color: '#DF0067' },
    description: 'techDesc.prestashop',
    aliases: ['ecommerce', 'shop', 'php', 'cms'],
  },
  {
    id: 'sanity',
    name: 'Sanity',
    categories: ['backend'],
    years: '1',
    since: '2022',
    logo: image(sanityLogo),
    description: 'sanityjs',
    aliases: ['cms', 'headless'],
  },

  // Cloud & DevOps
  {
    id: 'aws',
    name: 'AWS',
    categories: ['cloud'],
    years: '4',
    favorite: true,
    logo: { kind: 'brand', icon: faAws, color: '#FF9900' },
    description: 'techDesc.aws',
    aliases: ['amazon', 'lambda', 'api gateway', 'dynamodb', 'sns', 'sqs', 's3', 'serverless'],
  },
  {
    id: 'sst-cdk',
    name: 'SST · AWS CDK',
    categories: ['cloud'],
    years: '2',
    favorite: true,
    logo: { kind: 'badge', text: 'SST', color: '#E27152' },
    description: 'techDesc.sst',
    aliases: ['cdk', 'iac', 'infra', 'cloudformation'],
  },
  {
    id: 'terraform',
    name: 'Terraform',
    categories: ['cloud'],
    years: '2',
    logo: { kind: 'badge', text: 'Tf', color: '#7B42BC' },
    description: 'techDesc.terraform',
    aliases: ['iac', 'infra', 'hcl'],
  },
  {
    id: 'pulumi',
    name: 'Pulumi',
    categories: ['cloud'],
    years: '1',
    logo: { kind: 'badge', text: 'Pu', color: '#8A3391' },
    description: 'techDesc.pulumi',
    aliases: ['iac', 'infra'],
  },
  {
    id: 'datadog',
    name: 'Datadog',
    categories: ['cloud', 'testing'],
    years: '> 2',
    logo: { kind: 'badge', text: 'Dd', color: '#632CA6' },
    description: 'techDesc.datadog',
    aliases: ['observability', 'monitoring', 'apm', 'rum', 'synthetics', 'logs'],
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    categories: ['cloud'],
    years: '4',
    since: '2020',
    logo: image(googleCloudLogo),
    description: 'googleCloud',
    aliases: ['gcp', 'cloud functions'],
    projects: [BLOG, EUCALYPTO, STONKS],
  },
  {
    id: 'firebase',
    name: 'Firebase',
    categories: ['cloud', 'data'],
    years: '5',
    since: '2020',
    logo: image(firebaseLogo),
    description: 'firebase',
    aliases: ['firestore', 'auth', 'google'],
    projects: [EUCALYPTO],
  },
  {
    id: 'azure-functions',
    name: 'Azure Functions',
    categories: ['cloud'],
    years: '< 1',
    logo: { kind: 'brand', icon: faMicrosoft, color: '#0078D4' },
    description: 'techDesc.azureFunctions',
    aliases: ['azure', 'microsoft', 'serverless'],
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    categories: ['cloud'],
    years: '> 4',
    since: '2016',
    logo: image(cloudflareLogo),
    description: 'cloudflare',
    aliases: ['cdn', 'dns'],
    projects: [STONKS, EUCALYPTO],
  },
  {
    id: 'heroku',
    name: 'Heroku',
    categories: ['cloud'],
    years: '3',
    since: '2020',
    logo: image(herokuLogo),
    description: 'heroku',
    aliases: ['paas', 'deploy'],
    projects: [BLOG, EUCALYPTO, STONKS, LOT_OF_NEWS],
  },
  {
    id: 'docker',
    name: 'Docker',
    categories: ['cloud', 'tools'],
    years: '> 3',
    logo: { kind: 'brand', icon: faDocker, color: '#2496ED' },
    description: 'techDesc.docker',
    aliases: ['containers', 'compose'],
  },
  {
    id: 'ci-cd',
    name: 'CI/CD',
    categories: ['cloud', 'tools'],
    years: '> 2',
    logo: { kind: 'icon', icon: ArrowPathIcon, color: '#2088FF' },
    description: 'techDesc.cicd',
    aliases: ['github actions', 'gitlab ci', 'pipelines', 'devops', 'deploy'],
  },
  {
    id: 'kafka',
    name: 'Kafka',
    categories: ['backend', 'cloud'],
    years: '> 2',
    logo: { kind: 'badge', text: 'Kf', color: '#6B7280' },
    description: 'techDesc.kafka',
    aliases: ['events', 'event-driven', 'streaming', 'queues'],
  },

  // Data
  {
    id: 'sql-orm',
    name: 'SQL · ORM',
    categories: ['data'],
    years: '> 6',
    logo: { kind: 'icon', icon: CircleStackIcon, color: '#336791' },
    description: 'techDesc.sqlOrm',
    aliases: ['sql', 'orm', 'relational', 'database', 'bbdd'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    categories: ['data'],
    years: '> 2',
    logo: { kind: 'badge', text: 'Pg', color: '#336791' },
    description: 'techDesc.postgresql',
    aliases: ['postgres', 'sql'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    categories: ['data'],
    years: '> 4',
    since: '2016',
    logo: image(mysqlLogo),
    description: 'mysql',
    aliases: ['sql'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    categories: ['data'],
    years: '5',
    since: '2020',
    logo: image(mongodbLogo),
    description: 'mongodb',
    aliases: ['mongo', 'nosql', 'mongoose'],
    projects: [AI_ARTI],
  },
  {
    id: 'dynamodb',
    name: 'DynamoDB',
    categories: ['data', 'cloud'],
    years: '> 2',
    logo: { kind: 'badge', text: 'Dy', color: '#4053D6' },
    description: 'techDesc.dynamodb',
    aliases: ['aws', 'nosql'],
  },
  {
    id: 'redis',
    name: 'Redis',
    categories: ['data'],
    years: '> 3',
    logo: { kind: 'badge', text: 'Rd', color: '#DC382D' },
    description: 'techDesc.redis',
    aliases: ['cache', 'pubsub', 'streams', 'queues'],
  },

  // Testing & quality
  {
    id: 'jest-vitest',
    name: 'Jest · Vitest',
    categories: ['testing'],
    years: '5',
    since: '2020',
    favorite: true,
    logo: image(jestLogo),
    description: 'jest',
    aliases: ['jest', 'vitest', 'unit', 'tdd'],
    projects: [BLOG, EUCALYPTO, STONKS],
  },
  {
    id: 'cypress',
    name: 'Cypress',
    categories: ['testing'],
    years: '> 4',
    since: '2016',
    logo: image(cypressLogo),
    description: 'cypress',
    aliases: ['e2e'],
    projects: [EUCALYPTO],
  },
  {
    id: 'sonarqube',
    name: 'SonarQube',
    categories: ['testing'],
    years: '> 2',
    logo: { kind: 'badge', text: 'Sq', color: '#4E9BCD' },
    description: 'techDesc.sonarqube',
    aliases: ['quality', 'static analysis', 'lint'],
  },

  // AI
  {
    id: 'claude-code',
    name: 'Claude Code',
    categories: ['ai', 'tools'],
    years: '> 1',
    since: '2025',
    favorite: true,
    logo: { kind: 'icon', icon: SparklesIcon, color: '#D97757' },
    description: 'techDesc.claudeCode',
    aliases: ['ia', 'llm', 'anthropic', 'mcp', 'agents'],
  },
  {
    id: 'llm-agents',
    name: 'LLM · Agents',
    categories: ['ai', 'backend'],
    since: '2026',
    favorite: true,
    logo: { kind: 'icon', icon: CpuChipIcon, color: '#7C5CFF' },
    description: 'techDesc.llmAgents',
    aliases: ['ia', 'ai', 'mcp', 'agents-hub', 'assistant', 'claude'],
  },

  // Tools
  {
    id: 'git',
    name: 'Git · GitHub',
    categories: ['tools'],
    years: '> 6',
    logo: { kind: 'brand', icon: faGitAlt, color: '#F05032' },
    description: 'techDesc.git',
    aliases: ['github', 'pull requests', 'ci'],
  },
];
