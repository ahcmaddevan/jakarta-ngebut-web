# Situs Jakarta Ngebut

Next.js (App Router) + React + TypeScript. Semua halaman statis, jadi cepat dan hemat kuota Vercel.

## Jalankan di komputer

Butuh Node.js 20.9 ke atas.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Pasang di Vercel

**Lewat GitHub (disarankan, tiap push langsung diperbarui)**

```bash
git init && git add . && git commit -m "Situs Jakarta Ngebut"
git branch -M main
git remote add origin https://github.com/NAMAMU/jakarta-ngebut-web.git
git push -u origin main
```

Lalu buka vercel.com/new, pilih repo itu, tekan **Deploy**. Tidak ada setelan yang perlu diubah.
Kirim lewat `git push`, jangan lewat tombol unggah di situs GitHub, karena berkas APK-nya terlalu besar untuk tombol itu.

**Langsung dari komputer, tanpa GitHub**

```bash
npx vercel          # pratinjau
npx vercel --prod   # tayang
```

**Domain sendiri:** di Vercel buka proyeknya, lalu **Settings > Domains**. Alamat di peta situs dan gambar pratinjau tautan mengikuti domain produksi secara otomatis setelah deploy berikutnya.

## Ganti versi APK

1. Timpa `public/unduh/Jakarta-Ngebut.apk` dengan APK baru.
2. Ubah `versi` di `lib/situs.ts`.
3. Push atau deploy lagi. Ukuran dan kode SHA-256 di situs dihitung ulang sendiri.

APK baru harus ditandatangani kunci yang sama (`jakarta-ngebut.jks`) dan `versionCode`-nya lebih besar, supaya bisa dipasang di atas versi lama. Kuncinya jangan pernah disimpan di repo ini.

## Kalau yang mengunduh sudah ramai

Paket gratis Vercel memberi 100 GB per bulan, cukup untuk sekitar 2.000 unduhan APK. Kalau lebih, taruh APK-nya di GitHub Releases, lalu isi alamatnya di `lib/situs.ts`:

```ts
apk: 'https://github.com/NAMAMU/REPO/releases/latest/download/Jakarta-Ngebut.apk',
apkMB: 42,
```

Sesudah itu hapus berkas di `public/unduh`.

## Yang sering diubah

| Yang diubah | Tempatnya |
|---|---|
| Versi, alamat APK, nomor WhatsApp, email | `lib/situs.ts` |
| Nama dan keterangan trek, data mobil | `lib/data.ts` |
| Judul, pertanyaan, langkah pasang | `app/page.tsx` |
| Panduan pasang, privasi | `app/cara-pasang/page.tsx`, `app/privasi/page.tsx` |
| Warna rambu dan tata letak | `app/globals.css` |
| Video bagian atas | `public/video` (yang `tegak` untuk HP) |

`whatsapp` dan `email` di `lib/situs.ts` dipakai di kaki halaman dan halaman privasi. Yang dikosongkan tidak ditampilkan.

Huruf Overpass dan Kanit memakai lisensi SIL OFL, salinannya ada di `app/fonts`.
