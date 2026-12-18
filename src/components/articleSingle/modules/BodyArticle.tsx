import React, { ReactNode } from 'react';

/** The article's HTML. Its typography lives in src/styles/global.css (#post). */
const BodyArticle = ({ postinHTML }: { postinHTML: ReactNode }) => {
  return (
    <div id="post" className="font-sans">
      {postinHTML}
    </div>
  );
};

export default BodyArticle;
