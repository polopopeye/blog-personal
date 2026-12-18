import Head from 'next/head';

interface SiteHeadProps {
  title: string;
  description: string;
}

// Server-rendered title and description, so search results and link previews show them.
const SiteHead = ({ title, description }: SiteHeadProps) => (
  <Head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary" />
  </Head>
);

export default SiteHead;
