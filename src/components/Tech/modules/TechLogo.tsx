import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { TechLogo as Logo } from '../techData';

/** The logo of a technology, drawn the same size whatever kind it is. */
const TechLogo = ({ logo, name, size = 'md' }: { logo: Logo; name: string; size?: 'md' | 'lg' }) => {
  const box = size === 'lg' ? 'h-28 w-28' : 'h-20 w-20';

  switch (logo.kind) {
    case 'image':
      return (
        <img
          src={typeof logo.src === 'string' ? logo.src : logo.src.src}
          alt={name}
          loading="lazy"
          className={`${box} object-contain`}
        />
      );
    case 'brand':
      return (
        <span className={`${box} flex items-center justify-center`} style={{ color: logo.color }} aria-label={name}>
          <FontAwesomeIcon icon={logo.icon} className={size === 'lg' ? 'text-[6.5rem]' : 'text-[4.5rem]'} />
        </span>
      );
    case 'icon': {
      const Icon = logo.icon;
      return (
        <span className={`${box} flex items-center justify-center`} aria-label={name}>
          <Icon className="h-full w-full" style={{ color: logo.color }} strokeWidth={1.4} />
        </span>
      );
    }
    case 'badge':
      // Brands without a logo here: their initials in their colour.
      return (
        <span
          className={`${box} flex items-center justify-center rounded-2xl font-black tracking-tight text-white shadow-lg`}
          style={{
            backgroundColor: logo.color,
            fontSize: size === 'lg' ? (logo.text.length > 2 ? '2.1rem' : '2.8rem') : logo.text.length > 2 ? '1.5rem' : '2rem',
          }}
          aria-label={name}
        >
          {logo.text}
        </span>
      );
  }
};

export default TechLogo;
