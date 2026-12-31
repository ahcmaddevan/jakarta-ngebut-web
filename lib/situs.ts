// Semua yang sering diubah ada di sini.
export const SITUS = {
  nama: 'Jakarta Ngebut',
  versi: '10.1',

  // Berkas APK. Bisa jalur di folder public, atau alamat lengkap (misalnya dari GitHub Releases).
  // Kalau memakai alamat lengkap, isi juga apkMB karena ukurannya tidak bisa dibaca otomatis.
  apk: '/unduh/Jakarta-Ngebut.apk',
  apkMB: 0,

  // Email atau tautan WhatsApp untuk halaman privasi dan kaki halaman. Dikosongkan = tidak ditampilkan.
  // Contoh: { label: 'halo@domainmu.com', href: 'mailto:halo@domainmu.com' }
  kontak: null as { label: string; href: string } | null,

  privasiSejak: '31 Desember 2026',
};

/** Alamat situs. Di Vercel terisi sendiri dari domain produksi, atau atur lewat NEXT_PUBLIC_SITE_URL. */
export const ALAMAT =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');
