import type { MetadataRoute } from 'next';
import { ALAMAT } from '@/lib/situs';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/unduh/' }, sitemap: `${ALAMAT}/sitemap.xml` };
}
