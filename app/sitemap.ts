import type { MetadataRoute } from 'next';
import { ALAMAT } from '@/lib/situs';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/cara-pasang', '/privasi'].map((j) => ({ url: ALAMAT + j, lastModified: new Date() }));
}
