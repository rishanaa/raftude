import type { Metadata } from 'next';
import { Header, Footer } from '@/components/site-shell';
import './globals.css';
import './home.css';
import './seo.css';
import { defaultDescription, siteName, siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Wholesale Bag Manufacturer in Kerala | Raftude Bags', template: '%s | Raftude Bags' },
  description: defaultDescription,
  applicationName: siteName,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><div id="raftude-refined"><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></div></body></html>;
}

