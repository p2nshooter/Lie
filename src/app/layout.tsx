import type { Metadata } from 'next';
import { SiteBeacon } from "@/components/SiteBeacon";
import { DM_Serif_Display, Figtree } from 'next/font/google';
import './globals.css';
import './copa2026.css';
import { SITE } from '@/lib/site';
import { AD_ACCOUNTS } from '@/lib/adsense';
import { SiteHeader, SiteFooter } from '@/components/Site';
import { EcoBand } from '@/components/EcoBand';
import { Copa2026 } from '@/components/Copa2026';
import { PearlRipple } from '@/components/PearlRipple';
import { Analytics } from '@/components/Analytics';
import { jsonLdHtml } from '@/lib/json-ld';

// Pearl basins & rosewater (docs/ADSENSE-BLUEPRINT.md §4 in ulyah.com):
// DM Serif Display for headings, Figtree for reading.
const serif = DM_Serif_Display({ subsets: ['latin'], weight: ['400'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const sans = Figtree({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: '/' },
  // apple-icon.png, opengraph-image.png and twitter-image.png sit in app/ (file conventions).
  icons: { icon: '/icon.svg?v=2', shortcut: '/icon.svg?v=2' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  openGraph: { siteName: SITE.name, type: 'website', locale: 'en_US' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>
        {/* Google AdSense — verification + loader on every page. */}
        {/* One google-adsense-account meta tag per authorised account (src/lib/adsense.ts); and one code snippet per account below. */}
        {AD_ACCOUNTS.map((account) => (
          <meta key={account} name="google-adsense-account" content={account} />
        ))}
        {/* One AdSense code snippet per account, the primary first (owner, 27 Nov 2026: "check box nya bergeser ke cuplikan
            adsense … bikinin cuplikanya manual"), so every account can verify the site by the code-snippet method. */}
        {AD_ACCOUNTS.map((account) => (
          <script
            key={`ads-${account}`}
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${account}`}
            crossOrigin="anonymous"
          />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdHtml({
              '@context': 'https://schema.org',
              '@graph': [
                { '@type': 'Organization', '@id': `${SITE.url}#org`, name: SITE.name, url: SITE.url, logo: `${SITE.url}/icon.svg` },
                { '@type': 'WebSite', '@id': `${SITE.url}#site`, name: SITE.name, url: SITE.url, publisher: { '@id': `${SITE.url}#org` }, inLanguage: 'en' },
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans">
        <SiteBeacon />
        <Copa2026 />
        <SiteHeader />
        <PearlRipple />
        <main className="min-h-[60vh]">{children}</main>
        <EcoBand />
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
