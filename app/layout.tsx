import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { ALAMAT, SITUS } from '@/lib/situs';
import './globals.css';

// Overpass: turunan huruf rambu jalan tol. Kanit miring: huruf judul di dalam game.
const rambu = localFont({
  src: [
    { path: './fonts/overpass-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/overpass-latin-600-normal.woff2', weight: '600' },
    { path: './fonts/overpass-latin-800-normal.woff2', weight: '800' },
  ],
  variable: '--huruf-rambu',
  display: 'swap',
});
const judul = localFont({
  src: [{ path: './fonts/kanit-latin-800-italic.woff2', weight: '800', style: 'italic' }],
  variable: '--huruf-judul',
  display: 'swap',
});

const keterangan =
  'Game balap 3D gratis untuk Android dengan 10 trek Indonesia, 22 mobil, dan 3 motor. Main bareng sampai 6 orang pakai kode ruang.';

export const metadata: Metadata = {
  metadataBase: new URL(ALAMAT),
  title: { default: `${SITUS.nama}, game balap di jalanan Indonesia`, template: `%s | ${SITUS.nama}` },
  description: keterangan,
  applicationName: SITUS.nama,
  alternates: { canonical: './' },
  openGraph: { type: 'website', locale: 'id_ID', siteName: SITUS.nama, title: SITUS.nama, description: keterangan, url: './' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#00573a', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function Akar({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${rambu.variable} ${judul.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="lompat" href="#isi">
          Langsung ke isi
        </a>
        {children}
      </body>
    </html>
  );
}
