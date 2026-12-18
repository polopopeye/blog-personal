import React from 'react';
import profileUrl from '../../../images/profile.jpg';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';

const ProfilePicture = () => {
  const { t } = useTranslation('common');
  return (
    <div className="troll-spin inline-flex rounded-full p-1 ring-2 ring-tertiary">
      <Image
        alt={t('tooHotPerson')}
        className="h-28 w-28 rounded-full object-cover"
        src={profileUrl}
        width={112}
        height={112}
        // No "priority": it adds a <link> through next/head, and next/head then
        // blanks the page title that Helmet (src/components/seo.tsx) sets.
      />
    </div>
  );
};

export default ProfilePicture;
