import { Html, Head, Main, NextScript } from 'next/document';
import { themeBootScript } from '../src/components/themeSelector/themes';

export default function Document() {
  return (
    <Html>
      <Head>
        <link rel="icon" type="image/jpg" href="/favicon.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Paints the saved theme before the page shows, so it never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
