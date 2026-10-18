import type { Metadata } from 'next';
import { Header, Footer } from '@/components/site-shell';
import './globals.css';
import './home.css';

export const metadata: Metadata = { title: { default: 'Raftude — Carry your identity', template: '%s | Raftude' }, description: 'Custom bags, thoughtful branding and durable craftsmanship. Made in Manjeri, Kerala, since 2015.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><div id="raftude-refined"><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></div></body></html>;
}

