import Link from 'next/link';
import HomePage from '@/components/home-page';
import { businessSchema, defaultDescription, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('Wholesale Bag Manufacturer in Kerala', defaultDescription, '/');

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema).replace(/</g, '\\u003c') }} />
    <section className="home-business-intro" aria-labelledby="home-business-title">
      <div className="home-container"><p className="home-business-brand">Raftude Bags · Manjeri, Kerala, India</p><h1 id="home-business-title">Wholesale &amp; Custom Bag Manufacturer in Kerala</h1><p>Raftude Bags manufactures backpacks, laptop bags, travel bags and custom branded bags in Manjeri, Malappuram. Since 2015, we have served businesses, institutions and retailers with wholesale bag manufacturing, private label production and delivery across India.</p><div className="home-business-links"><Link href="/services">Explore bag manufacturing services ↗</Link><Link href="/contact">Discuss your bulk order ↗</Link></div></div>
    </section>
    <HomePage />
  </>;
}
