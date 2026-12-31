import Link from 'next/link';
import { Kaki, Kepala } from '@/components/Kerangka';

export default function TidakAda() {
  return (
    <>
      <div className="atas-kecil">
        <Kepala />
      </div>
      <main id="isi" className="lebar tulisan">
        <h1>Jalan ini buntu</h1>
        <p className="pengantar">Halaman yang kamu cari tidak ada atau sudah pindah.</p>
        <p>
          <Link href="/">Putar balik ke beranda</Link>
        </p>
      </main>
      <Kaki />
    </>
  );
}
