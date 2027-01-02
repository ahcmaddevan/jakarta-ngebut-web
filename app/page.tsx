import Link from 'next/link';
import { BilahUnduh } from '@/components/BilahUnduh';
import { Garasi } from '@/components/Garasi';
import { Kaki, Kepala } from '@/components/Kerangka';
import { Mode } from '@/components/Mode';
import { Panah } from '@/components/Panah';
import { Perangkat } from '@/components/Perangkat';
import { PilihTrek } from '@/components/PilihTrek';
import { Unduh } from '@/components/Unduh';
import { VideoLatar } from '@/components/VideoLatar';
import { infoApk } from '@/lib/apk';
import { ALAMAT, SITUS } from '@/lib/situs';

const TANYA = [
  {
    t: 'Bayar nggak?',
    j: 'Nggak. Gratis, tanpa iklan, dan nggak ada pembelian pakai uang asli. Semua mobil dibeli pakai koin hasil balapan.',
  },
  {
    t: 'HP apa saja yang bisa?',
    j: 'Android 10 ke atas. Di HP dengan RAM 3–4 GB, game otomatis mulai dengan grafis yang lebih ringan. Versi iPhone belum ada.',
  },
  {
    t: 'Harus online terus?',
    j: 'Nggak. Karier, balapan lawan bot, dan garasi bisa tanpa internet. Main bareng satu WiFi atau hotspot juga bisa. Internet dipakai untuk menyimpan progres ke akun, main jarak jauh, lawan acak, dan papan peringkat.',
  },
  {
    t: 'Kenapa Android kasih peringatan waktu dipasang?',
    j: 'Karena APK ini dipasang langsung, bukan lewat toko aplikasi. Unduh hanya dari situs ini. Kalau mau memastikan berkasnya asli, cocokkan kode SHA-256 di halaman Cara pasang.',
  },
  {
    t: 'Akunku hilang nggak kalau update atau ganti HP?',
    j: 'Nggak, kalau kamu sudah daftar. Progres disimpan di akunmu, jadi tinggal masuk dengan username atau email dan kata sandi di HP mana pun. Progres dari versi lama ikut masuk waktu kamu mendaftar.',
  },
  {
    t: 'Lupa kata sandi, gimana?',
    j: 'Di layar Masuk, tekan Lupa kata sandi dan pakai kode pemulihan yang muncul waktu kamu daftar. Kalau kodenya hilang, hubungi kami lewat kontak di bawah.',
  },
  {
    t: 'Kode ruang temanku nggak ketemu.',
    j: `Pastikan semua memakai versi yang sama (sekarang ${SITUS.versi}), dan game di HP pembuat ruang tetap terbuka di layar ruang.`,
  },
];

export default function Beranda() {
  const apk = infoApk();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['VideoGame', 'MobileApplication'],
    name: SITUS.nama,
    url: ALAMAT,
    image: `${ALAMAT}/opengraph-image.jpg`,
    description: 'Game balap 3D dengan 10 trek Indonesia, 22 mobil, dan 3 motor.',
    genre: 'Racing',
    applicationCategory: 'GameApplication',
    operatingSystem: 'Android 10+',
    softwareVersion: SITUS.versi,
    inLanguage: ['id', 'en'],
    numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 6 },
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'IDR' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <section className="atas" id="atas" aria-labelledby="judul">
        <VideoLatar />
        <Kepala />
        <div className="gantri">
          <div className="rangka" aria-hidden="true" />
          <div className="gantungan">
            <div className="rambu hijau utama">
              <Panah />
              <div>
                <h1 id="judul">Balapan di jalanan Indonesia</h1>
                <p>Semanggi, Malioboro, Suramadu, sampai Danau Toba</p>
              </div>
            </div>
            <Unduh apk={apk} />
          </div>
        </div>
      </section>

      <main id="isi">
        <section className="lebar bagian" id="trek">
          <h2>Sepuluh trek, dari Semanggi sampai Toba</h2>
          <p className="pengantar">
            Tiap trek bisa siang, senja, malam, hujan, atau kabut tebal. Cari jalan pintasnya, dan tempelkan mobil di dinding miring.
          </p>
          <PilihTrek />
        </section>

        <section className="lebar bagian" id="mode">
          <h2>Menang nggak harus finish pertama</h2>
          <Mode />
          <p className="pengantar">
            Ada juga karier 9 bab dengan bos di tiap akhir bab, turnamen, balapan panjang dengan pit stop, dan editor untuk bikin trek
            sendiri.
          </p>
        </section>

        <section className="gelap" id="mobil">
          <div className="lebar bagian">
            <h2>22 mobil dan 3 motor di garasi</h2>
            <p className="pengantar">
              Semua dibeli pakai koin hasil balapan, bukan uang asli. Naikkan mesinnya, ganti velg dan bodinya, tempel stiker, lalu
              pilih klakson dan warna api nitronya.
            </p>
            <Garasi />
          </div>
        </section>

        <section className="lebar bagian mabar" id="mabar">
          <div className="pelat" role="img" aria-label="Contoh kode ruang: LY52, dibuat seperti pelat nomor">
            <span>LY52</span>
            <small>Kode ruang</small>
          </div>
          <div>
            <h2>Kirim kodenya, langsung balapan</h2>
            <p className="pengantar">
              Buat ruang, lalu kirim empat huruf dan angka itu ke teman. Sampai 6 orang dalam satu balapan. Kalau sinyal putus di tengah
              jalan, kamu masuk lagi di posisi terakhirmu.
            </p>
            <dl>
              <div>
                <dt>Satu WiFi atau hotspot</dt>
                <dd>HP saling terhubung langsung, tanpa internet.</dd>
              </div>
              <div>
                <dt>Beda kota</dt>
                <dd>Pakai kode yang sama lewat internet.</dd>
              </div>
              <div>
                <dt>Nggak ada teman yang online</dt>
                <dd>Tekan Cari lawan acak. Hitungan mundur mulai begitu ada dua orang.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="lebar bagian" id="pasang">
          <div className="rambu biru papan-pasang">
            <div>
              <h2>Pasang dalam empat langkah</h2>
              <ol>
                <li>Tekan Unduh APK dan tunggu sampai selesai.</li>
                <li>Buka berkasnya dari notifikasi atau folder Download.</li>
                <li>Kalau diminta, izinkan pemasangan dari browser yang kamu pakai.</li>
                <li>Tekan Instal, lalu buka gamenya.</li>
              </ol>
              <p>
                Ada yang macet? <Link href="/cara-pasang">Baca panduan lengkapnya</Link>
              </p>
            </div>
            <div className="ambil">
              <Unduh apk={apk} />
              <Perangkat />
            </div>
          </div>
        </section>

        <section className="lebar bagian tanya" id="tanya">
          <h2>Yang sering ditanya</h2>
          <div>
            {TANYA.map((q) => (
              <details key={q.t}>
                <summary>{q.t}</summary>
                <p>{q.j}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Kaki />
      <BilahUnduh>
        <Unduh apk={apk} ringkas />
      </BilahUnduh>
    </>
  );
}
