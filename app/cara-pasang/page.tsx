import type { Metadata } from 'next';
import { Kaki, Kepala } from '@/components/Kerangka';
import { Unduh } from '@/components/Unduh';
import { infoApk } from '@/lib/apk';
import { SITUS } from '@/lib/situs';

export const metadata: Metadata = {
  title: 'Cara pasang di Android',
  description: 'Cara memasang dan memperbarui APK Jakarta Ngebut, masuk ke akun, dan mengatasi pesan kesalahan.',
};

export default function CaraPasang() {
  const apk = infoApk();
  return (
    <>
      <div className="atas-kecil">
        <Kepala />
      </div>
      <main id="isi" className="lebar tulisan">
        <h1>Cara pasang di Android</h1>
        <p className="pengantar">Butuh Android 10 ke atas{apk.mb && ` dan unduhan sekitar ${apk.mb}`}. Nama tombolnya bisa sedikit berbeda di tiap merek HP.</p>
        <Unduh apk={apk} />

        <h2>Pasang pertama kali</h2>
        <ol>
          <li>Tekan <b>Unduh APK</b>. Kalau browser bertanya apakah berkasnya mau disimpan, pilih <b>Tetap download</b>.</li>
          <li>Buka <b>Jakarta-Ngebut-{SITUS.versi}.apk</b> dari notifikasi, atau dari folder Download di aplikasi Files.</li>
          <li>Android akan meminta izin memasang dari browser itu. Tekan <b>Setelan</b>, nyalakan <b>Izinkan dari sumber ini</b>, lalu kembali.</li>
          <li>Tekan <b>Instal</b>, tunggu sebentar, lalu tekan <b>Buka</b>.</li>
          <li>Sesudah selesai, izin tadi boleh dimatikan lagi.</li>
        </ol>

        <h2>Memperbarui</h2>
        <p>
          Unduh versi baru dan pasang langsung di atas versi lama. Jangan mencopot yang lama dulu, supaya akunmu langsung terpakai lagi.
          Untuk main bareng, semua orang di ruang itu perlu memakai versi yang sama.
        </p>

        <h2>Akun dan progres</h2>
        <p>
          Waktu pertama dibuka, daftar dengan username, email, dan kata sandi. Progresmu disimpan di akun itu. Ganti HP atau game sempat
          dicopot? Pasang lagi, pilih <b>Masuk</b>, dan progresmu kembali. Simpan juga <b>kode pemulihan</b> yang muncul sesudah daftar, untuk
          jaga-jaga kalau lupa kata sandi.
        </p>
        <p>
          Belum sempat daftar dan game terlanjur dicopot? Di layar Daftar, tekan <b>Pulihkan dari berkas</b>, lalu pilih berkas di folder{' '}
          <b>Download/Jakarta Ngebut</b>. Kalau ada beberapa, ambil yang paling baru.
        </p>

        <h2>Kalau gagal</h2>
        <dl>
          <dt>“Aplikasi tidak terpasang”</dt>
          <dd>
            Biasanya memori HP penuh, atau di HP sudah ada versi yang lebih baru atau dari sumber lain. Kosongkan memori dulu. Kalau masih
            gagal, copot versi lama, pasang lagi, lalu masuk ke akunmu.
          </dd>
          <dt>“Ada masalah saat mengurai paket”</dt>
          <dd>Unduhannya terputus di tengah jalan, atau HP-mu masih di bawah Android 10. Hapus berkasnya, lalu unduh lagi.</dd>
          <dt>Tombol Instal tidak bisa ditekan</dt>
          <dd>Matikan sebentar aplikasi yang menggambar di atas layar, seperti filter cahaya biru atau gelembung chat.</dd>
        </dl>

        {apk.sha256 && (
          <>
            <h2>Mencocokkan berkas</h2>
            <p>
              Dapat APK dari teman dan ragu isinya asli? Hitung SHA-256 berkas itu dengan aplikasi pengecek hash. Hasilnya harus sama persis
              dengan ini:
            </p>
            <code className="sidik">{apk.sha256}</code>
          </>
        )}
      </main>
      <Kaki />
    </>
  );
}
