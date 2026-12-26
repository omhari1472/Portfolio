import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Unbounded } from 'next/font/google';
import { me } from '@/lib/content';
import './globals.css';

const display = Unbounded({ subsets: ['latin'], variable: '--font-display', display: 'swap', weight: ['500', '700', '800'] });
const sans = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

const title = 'Hari Om, Backend Engineer';
const description =
  'Backend engineer who builds the part of a product customers never see, then keeps it running. APIs, queues, PostgreSQL, infrastructure and security.';

export const metadata: Metadata = {
  metadataBase: new URL(me.site),
  title,
  description,
  authors: [{ name: me.name }],
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', locale: 'en_US', url: '/' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = { themeColor: '#1d3bea' };

// Runs before first paint so a saved theme never flashes the wrong colours.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: me.name,
  jobTitle: me.role,
  url: me.site,
  email: `mailto:${me.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
  sameAs: [me.github, me.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
