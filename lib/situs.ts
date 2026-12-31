// Semua yang sering diubah ada di sini.
export const SITUS = {
  nama: 'Jakarta Ngebut',
  versi: '10.1',

  // Berkas APK. Bisa jalur di folder public, atau alamat lengkap (misalnya dari GitHub Releases).
  // Kalau memakai alamat lengkap, isi juga apkMB karena ukurannya tidak bisa dibaca otomatis.
  apk: '/unduh/Jakarta-Ngebut.apk',
  apkMB: 0,

  // Kontak di kaki halaman dan halaman privasi. Yang dikosongkan ('') tidak ditampilkan.
  whatsapp: '085784856257', // contoh: '081234567890'
  email: 'teamlynovra@gmail.com', // contoh: 'halo@domainmu.com'

  privasiSejak: '31 Desember 2026',
};

/** Daftar kontak yang sudah jadi tautan. Nomor 08... otomatis diubah ke 628... untuk wa.me. */
export const KONTAK: { label: string; href: string }[] = [];
const nomor = SITUS.whatsapp.replace(/\D/g, '').replace(/^0/, '62');
if (nomor) {
  KONTAK.push({
    label: 'WhatsApp',
    href: `https://wa.me/${nomor}?text=${encodeURIComponent(`Halo, saya mau tanya soal ${SITUS.nama}.`)}`,
  });
}
if (SITUS.email) KONTAK.push({ label: SITUS.email, href: `mailto:${SITUS.email}` });

/** Alamat situs. Di Vercel terisi sendiri dari domain produksi, atau atur lewat NEXT_PUBLIC_SITE_URL. */
export const ALAMAT =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');
