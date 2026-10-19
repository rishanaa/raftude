import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/services', '/about', '/contact', '/terms-and-conditions'].map(path => ({ url: `${siteUrl}${path}` }));
}
