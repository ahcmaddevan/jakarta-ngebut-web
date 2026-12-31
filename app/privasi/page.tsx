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
          Aplikasi ini tidak meminta data pribadi seperti email, nomor telepon, atau lokasi. Tidak ada iklan dan tidak ada layanan analitik.
          Yang dikirim lewat internet hanya yang dijelaskan di bagian Papan peringkat dan Main bareng.
        </p>

        <h2>Data yang disimpan di HP</h2>
        <p>
          Nama pembalap yang kamu ketik, koin, mobil, rekor, dan pengaturan disimpan di dalam HP. Kalau pencadangan Android menyala,
          simpanan game bisa ikut dicadangkan ke akun Google milikmu. Salinan yang sama ditulis otomatis ke folder Download/Jakarta Ngebut
          di HP supaya akunmu bisa dipulihkan. Berkas itu tidak dikirim ke mana-mana.
        </p>

        <h2>Izin yang dipakai</h2>
        <p>
          Getar untuk getaran waktu tabrakan. Internet dan siaran WiFi untuk main bareng dan papan peringkat. Sensor gerak hanya dibaca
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
          Matikan “Ikut papan peringkat” dulu kalau catatanmu mau ikut terhapus. Lalu hapus data aplikasi lewat Setelan Android atau copot
          aplikasinya, dan hapus berkas di folder Download/Jakarta Ngebut.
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
