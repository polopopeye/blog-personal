import React from 'react';

import { useTranslation } from 'next-i18next';
import store from '../../store';
import modalsSlice from '../../store/slice/modals';
import SideOver from './modules/SideOver';

import angularLogo from '../../images/icons/tech/angular.png';
import bootstrap from '../../images/icons/tech/bootstrap.png';
import cloudflare from '../../images/icons/tech/cloudflare.png';
import codeigniter from '../../images/icons/tech/codeigniter.png';
import cypress from '../../images/icons/tech/cypress.png';
import firebase from '../../images/icons/tech/firebase.png';
import gatsby from '../../images/icons/tech/gatsby.png';
import golang from '../../images/icons/tech/golang.png';
import googleCloud from '../../images/icons/tech/googleCloud.jpg';
import heroku from '../../images/icons/tech/heroku.jpg';
import jest from '../../images/icons/tech/jest.png';
import laravel from '../../images/icons/tech/laravel.png';
import mongodb from '../../images/icons/tech/mongodb.png';
import mysql from '../../images/icons/tech/mysql.png';
import nestjs from '../../images/icons/tech/nestjs.png';
import nextjs from '../../images/icons/tech/nextjs.png';
import nodejs from '../../images/icons/tech/nodejs.png';
import reactLogo from '../../images/icons/tech/react.png';
import sanityjs from '../../images/icons/tech/sanityjs.png';
import tailwind from '../../images/icons/tech/tailwind.png';
import tensorflowjs from '../../images/icons/tech/tensorflowjs.png';
import threejs from '../../images/icons/tech/threejs.png';
import typescript from '../../images/icons/tech/typescript.png';
import webgl from '../../images/icons/tech/webgl.png';
import wordpress from '../../images/icons/tech/wordpress.png';

const Tech = () => {
  const { t } = useTranslation('common');
  const files = [
    {
      name: 'React',
      years: '> 4', // Years of experience
      date: '30/10/2016', //Learned On
      description: t('react'),
      src: reactLogo,
      projects: [
        {
          name: 'My personal Blog',
          href: 'https://kennethsuarez.es/',
        },
        {
          name: 'Stonks Bot Project Front  End',
          href: 'https://stonksbot-344e2.web.app/',
        },
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
      ],
    },
    {
      name: 'AngularJS',
      years: '1', // Years of experience
      date: '2020', //Learned On
      description: t('angular'),
      src: angularLogo,
    },
    {
      name: 'Bootstrap',
      years: '> 4', // Years of experience
      date: '2016', //Learned On
      description: t('bootstrap'),
      src: bootstrap,
      projects: [
        {
          name: 'Stonks Bot Project Front  End',
          href: 'https://stonksbot-344e2.web.app/',
        },
      ],
    },
    {
      name: 'Cloudflare',
      years: '> 4', // Years of experience
      date: '2016', //Learned On
      description: t('cloudflare'),
      src: cloudflare,
      projects: [
        {
          name: 'Stonks Bot Project Front  End',
          href: 'https://stonksbot-344e2.web.app/',
        },
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
      ],
    },
    {
      name: 'CodeIgniter',
      years: '> 4', // Years of experience
      date: '2016', //Learned On
      description: t('codeigniter'),
      src: codeigniter,
      projects: [
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
      ],
    },
    {
      name: 'Cypress',
      years: '> 4', // Years of experience
      date: '2016', //Learned On
      description: t('cypress'),

      src: cypress,
      projects: [
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
      ],
    },
    {
      name: 'Firebase',
      years: '3', // Years of experience
      date: '2020', //Learned On
      description: t('firebase'),

      src: firebase,
      projects: [
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
      ],
    },
    {
      name: 'Gatsby',
      years: '3', // Years of experience
      date: '2020', //Learned On
      description: t('gatsby'),

      src: gatsby,
      projects: [
        {
          name: 'My personal Blog',
          href: 'https://kennethsuarez.es/',
        },
      ],
    },
    {
      name: 'Google Cloud',
      years: '3', // Years of experience
      date: '2020', //Learned On
      description: t('googleCloud'),

      src: googleCloud,
      projects: [
        {
          name: 'My personal Blog',
          href: 'https://kennethsuarez.es/',
        },
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
        {
          name: 'Stonks Bot Project Front  End',
          href: 'https://stonksbot-344e2.web.app/',
        },
      ],
    },
    {
      name: 'Heroku',
      years: '3', // Years of experience
      date: '2020', //Learned On
      description: t('heroku'),

      src: heroku,
      projects: [
        {
          name: 'My personal Blog',
          href: 'https://kennethsuarez.es/',
        },
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
        {
          name: 'Stonks Bot Project Front  End',
          href: 'https://stonksbot-344e2.web.app/',
        },
        {
          name: 'Lot Of news ',
          href: 'https://github.com/polopopeye/lotofnews.com',
        },
      ],
    },
    {
      name: 'Jest',
      years: '3', // Years of experience
      date: '2020', //Learned On
      description: t('jest'),
      src: jest,
      projects: [
        {
          name: 'My personal Blog',
          href: 'https://kennethsuarez.es/',
        },
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
        {
          name: 'Stonks Bot Project Front  End',
          href: 'https://stonksbot-344e2.web.app/',
        },
      ],
    },
    {
      name: 'Laravel',
      years: '3', // Years of experience
      date: '2020', //Learned On
      description: t('laravel'),

      src: laravel,
    },
    {
      name: 'MongoDB',
      years: '3', // Years of experience
      date: '2020', //Learned On
      description: t('mongodb'),
      src: mongodb,
      projects: [
        {
          name: 'AI Arti',
          href: 'https://github.com/polopopeye/AIArti.com',
        },
      ],
    },
    {
      name: 'MySQL',
      years: '>4', // Years of experience
      date: '2016', //Learned On
      description: t('mysql'),
      src: mysql,
    },
    {
      name: 'NestJS',
      years: '>4', // Years of experience
      date: '2016', //Learned On
      description: t('nestjs'),

      src: nestjs,
      projects: [
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
      ],
    },
    {
      name: 'Next.js',
      years: '>4', // Years of experience
      date: '2016', //Learned On
      description: t('nextjs'),

      src: nextjs,
      projects: [
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
      ],
    },
    {
      name: 'Node.js',
      years: '>4', // Years of experience
      date: '2016', //Learned On
      description: t('nodejs'),

      src: nodejs,
      projects: [
        {
          name: 'My personal Blog',
          href: 'https://kennethsuarez.es/',
        },
        {
          name: 'Stonks Bot Project Front  End',
          href: 'https://stonksbot-344e2.web.app/',
        },
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
        {
          name: 'AI Arti',
          href: 'https://github.com/polopopeye/AIArti.com',
        },
      ],
    },
    {
      name: 'Sanity',
      years: '1', // Years of experience
      date: '2022', //Learned On
      description: t('sanityjs'),

      src: sanityjs,
    },
    {
      name: 'Tailwind CSS',
      years: '3', // Years of experience
      date: '2019', //Learned On
      description: t('tailwind'),

      src: tailwind,
      projects: [
        {
          name: 'My personal Blog',
          href: 'https://kennethsuarez.es/',
        },
        {
          name: 'Eucalypto Group',
          href: 'https://eucalyptogroup.com/',
        },
      ],
    },
    {
      name: 'TensorFlow.js',
      years: '>4', // Years of experience
      date: '2016', //Learned On
      description: t('tensorflowjs'),

      src: tensorflowjs,
      projects: [
        {
          name: 'AI Arti',
          href: 'https://github.com/polopopeye/AIArti.com',
        },
      ],
    },
    {
      name: 'Three.js',
      years: '>4', // Years of experience
      date: '2016', //Learned On
      description: t('threejs'),

      src: threejs,
    },
    {
      name: 'TypeScript',
      years: '3', // Years of experience
      date: '2020', //Learned On
      description: t('typescript'),

      src: typescript,
    },
    {
      name: 'WebGL',
      years: '>4', // Years of experience
      date: '2016', //Learned On
      description: t('webgl'),

      src: webgl,
    },
    {
      name: 'WordPress',
      years: '>4', // Years of experience
      date: '2016', //Learned On
      description: t('wordpress'),

      src: wordpress,
    },
    {
      name: 'Go',
      years: '2', // Years of experience
      date: '2020', //Learned On
      description: t('golang'),

      src: golang,
    },
  ];

  const handleOpenSideOver = (currentTechData) => {
    store.dispatch(modalsSlice.actions.techSideOver(true));
    store.dispatch(modalsSlice.actions.setTechSideOver(currentTechData));
  };

  return (
    <>
      <SideOver />

      <div className="h-full flex overflow-hidden">
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex items-stretch overflow-hidden">
            <main className="flex-1 ">
              <div className="pt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex">
                  <h1 className="flex-1 text-3xl font-bold tracking-tight text-quaternary">{t('tech.title')}</h1>
                </div>

                <section className="mt-8 pb-16" aria-labelledby="gallery-heading">
                  <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5">
                    {files.map((file, i) => {
                      const { name, years, date, description, src, projects } = file;
                      return (
                        <li key={i} className="troll-tilt">
                          <button
                            type="button"
                            onClick={() => {
                              handleOpenSideOver({
                                name: name,
                                description: description,
                                years: years,
                                date: date,
                                source: typeof src === 'string' ? src : src?.src,
                                sharedWith: projects,
                              });
                            }}
                            className="troll-card group flex w-full flex-col overflow-hidden rounded-2xl bg-surface text-left shadow-lg shadow-black/10 ring-1 ring-line/10 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:ring-2 hover:ring-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                          >
                            {/* Logos are drawn for a white background, so they all get one. */}
                            <span className="flex h-36 w-full items-center justify-center bg-white p-6 sm:h-40">
                              <img
                                src={typeof src === 'string' ? src : src?.src}
                                className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
                                alt=""
                                loading="lazy"
                              />
                            </span>
                            <span className="block truncate border-t border-line/10 px-4 py-3 font-semibold text-quaternary">
                              {name}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
};

export default Tech;
