import HomePage from '@/components/home-page';
import { businessSchema, defaultDescription, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('Wholesale Bag Manufacturer in Kerala', defaultDescription, '/');

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema).replace(/</g, '\\u003c') }} />
    <HomePage />
  </>;
}
