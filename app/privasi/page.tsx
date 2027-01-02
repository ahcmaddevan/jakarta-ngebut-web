import type { Metadata } from 'next';
import { Kaki, Kepala } from '@/components/Kerangka';
import { KONTAK, SITUS } from '@/lib/situs';

export const metadata: Metadata = {
  title: 'Kebijakan privasi',
  description: 'Data apa saja yang dipakai Jakarta Ngebut, disimpan di mana, dan cara menghapusnya.',
};

export default function Privasi() {
  return (
    <>
      <div className="atas-kecil">
        <Kepala />
      </div>
      <main id="isi" className="lebar tulisan">
        <h1>Kebijakan privasi</h1>
        <p className="pengantar">Berlaku sejak {SITUS.privasiSejak}, untuk aplikasi Jakarta Ngebut dan situs ini.</p>

        <h2>Data yang dikumpulkan</h2>
        <p>
          Kamu bisa bermain tanpa akun. Kalau mendaftar, data berikut disimpan di server kami: username, email, kata sandi dalam bentuk
          acak yang tidak bisa dibaca, progres game (nama pembalap, koin, mobil, rekor, dan sejenisnya), tanggal daftar, dan waktu terakhir
          masuk.
        </p>
        <p>
          Email hanya dipakai untuk masuk dan memulihkan akun, tidak ditampilkan ke pemain lain. Alamat IP dipakai sebentar untuk mencegah
          percobaan masuk berulang dan tidak disimpan di akun. Kami tidak meminta nomor telepon atau lokasi, tidak memasang iklan atau
          layanan analitik, dan tidak menjual data.
        </p>
        <p>
          Isi pengiriman antara game dan server akun dienkripsi dan lewat jaringan Cloudflare. Data akun disimpan selama akunnya ada.
        </p>

        <h2>Data yang disimpan di HP</h2>
        <p>
          Progres dan pengaturan juga disimpan di dalam HP supaya game bisa dimainkan tanpa internet. Kalau pencadangan Android menyala,
          simpanan game bisa ikut dicadangkan ke akun Google milikmu. Salinan progres ditulis otomatis ke folder Download/Jakarta Ngebut di
          HP. Kata sandi tidak ikut disimpan di sana.
        </p>

        <h2>Izin yang dipakai</h2>
        <p>
          Getar untuk getaran waktu tabrakan. Internet dan siaran WiFi untuk akun, main bareng, dan papan peringkat. Sensor gerak hanya dibaca
          waktu fitur setir miring dinyalakan, dan tidak disimpan. Foto dan video balapan hanya disimpan ke galeri kalau kamu menekan tombol
          Simpan.
        </p>

        <h2>Papan peringkat</h2>
        <p>
          Kalau “Ikut papan peringkat” menyala di Pengaturan, nama pembalap, nama klub, gelar, poin klub, dan waktu terbaikmu dititipkan di
          server penghubung supaya bisa dilihat pemain lain. Matikan pilihan itu untuk berhenti ikut dan menghapus catatanmu dari server.
        </p>

        <h2>Main bareng</h2>
        <p>
          Waktu main bareng, termasuk lewat Cari lawan acak, nama pembalap, mobil, dan posisi mobilmu dikirim ke pemain lain di ruang yang
          sama. Kalau satu WiFi, datanya langsung antar HP. Kalau jarak jauh, HP dipertemukan lewat server penghubung game ini di belakang
          Cloudflare, layanan perantara cadangan (EMQX, HiveMQ, Eclipse, dan Mosquitto), serta server STUN dari Cloudflare dan Google. Isi
          pesannya dienkripsi. Seperti sambungan internet lain, layanan itu dan pemain di ruang yang sama bisa melihat alamat IP kamu.
        </p>

        <h2>Situs ini</h2>
        <p>
          Situs ini tidak memasang cookie, iklan, atau pelacak. Penyedia hosting (Vercel) mencatat data teknis seperti alamat IP dan jenis
          browser untuk menjalankan dan mengamankan layanannya.
        </p>

        <h2>Menghapus data</h2>
        <p>
          Untuk menghapus akun, buka Pengaturan, Kelola akun, lalu Hapus akun. Akun, email, progres, dan catatan papan peringkatnya dihapus
          dari server saat itu juga. Kalau server punya cadangan, salinan di dalamnya hilang waktu cadangan itu diganti. Tidak bisa masuk ke
          akunmu? Hubungi kami lewat kontak di bawah.
        </p>
        <p>
          Untuk menghapus data di HP, matikan “Ikut papan peringkat” dulu, hapus data aplikasi lewat Setelan Android atau copot aplikasinya,
          lalu hapus berkas di folder Download/Jakarta Ngebut.
        </p>

        {KONTAK.length > 0 && (
          <>
            <h2>Kontak</h2>
            <p>Ada pertanyaan soal data atau gamenya? Hubungi kami lewat:</p>
            <ul className="kontak">
              {KONTAK.map((k) => (
                <li key={k.href}>
                  <a href={k.href}>{k.label}</a>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
      <Kaki />
    </>
  );
}
