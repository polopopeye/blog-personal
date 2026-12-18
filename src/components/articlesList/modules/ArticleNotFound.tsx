import React, { useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { notFoundImgs } from '../../utils/globalConsts';
import randomNumber from '../../utils/randomNumber';

const ArticleNotFound = ({ display = 'none' }) => {
  // Random only in the browser: picking it during render made the server and
  // the browser disagree (hydration error).
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const pick = () => setImgIndex(randomNumber(0, notFoundImgs.length - 1));
    pick();
    const timer = setInterval(pick, 5000);
    return () => clearInterval(timer);
  }, []);

  const { t } = useTranslation('common');

  return (
    <>
      <h1 id="noresultsIndex" className="text-2xl text-center p-2 select-none" style={{ display: display }}>
        {t('sryNotFound')}

        <center>
          <img src={notFoundImgs[imgIndex]} alt="sry" className="w-full rounded-xl select-none pt-12 md:w-64" />
        </center>
      </h1>
    </>
  );
};

export default ArticleNotFound;
