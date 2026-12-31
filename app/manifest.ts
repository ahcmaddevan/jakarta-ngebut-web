import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Jakarta Ngebut',
    short_name: 'Jakarta Ngebut',
    description: 'Situs resmi game balap Jakarta Ngebut.',
    lang: 'id',
    start_url: '/',
    display: 'browser',
    background_color: '#e4e7e2',
    theme_color: '#00573a',
    icons: [{ src: '/gambar/ikon-512.png', sizes: '512x512', type: 'image/png' }],
  };
}
