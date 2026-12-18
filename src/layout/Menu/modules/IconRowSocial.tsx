import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faFacebook } from '@fortawesome/free-brands-svg-icons';

const LINKS = [
  { href: 'https://github.com/polopopeye', label: 'GitHub', icon: faGithub },
  { href: 'https://www.linkedin.com/in/kennethsuarez/', label: 'LinkedIn', icon: faLinkedin },
  { href: 'https://www.facebook.com/majestichalcon/', label: 'Facebook', icon: faFacebook },
];

const IconsRowSocial = () => {
  return (
    <div className="flex items-center justify-center gap-2">
      {LINKS.map(({ href, label, icon }) => (
        <a
          key={label}
          href={href}
          rel="noreferrer"
          target="_blank"
          aria-label={label}
          title={label}
          className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-sidebar-muted transition hover:-translate-y-0.5 hover:bg-line/10 hover:text-link"
        >
          <FontAwesomeIcon icon={icon} />
        </a>
      ))}
    </div>
  );
};

export default IconsRowSocial;
