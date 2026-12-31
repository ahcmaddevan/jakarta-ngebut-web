import Image from 'next/image';
import Link from 'next/link';
import { KONTAK, SITUS } from '@/lib/situs';
import logo from '@/public/gambar/logo.webp';

export function Kepala() {
  return (
    <header className="kepala">
      <Link href="/" className="logo">
        <Image src={logo} alt="Jakarta Ngebut, ke beranda" sizes="220px" loading="eager" />
      </Link>
      <nav aria-label="Menu utama">
        <Link href="/#trek">Trek</Link>
        <Link href="/#mobil">Mobil</Link>
        <Link href="/#mabar">Main bareng</Link>
        <Link href="/cara-pasang">Cara pasang</Link>
      </nav>
    </header>
  );
}

export function Kaki() {
  return (
    <footer className="kaki">
      <div className="lebar">
        <Image src={logo} alt="" sizes="200px" />
        <nav aria-label="Menu bawah">
          <Link href="/#trek">Trek</Link>
          <Link href="/#mobil">Mobil</Link>
          <Link href="/#mabar">Main bareng</Link>
          <Link href="/cara-pasang">Cara pasang</Link>
          <Link href="/privasi">Privasi</Link>
          {KONTAK.map((k) => (
            <a key={k.href} href={k.href}>
              {k.label}
            </a>
          ))}
        </nav>
        <p>Versi {SITUS.versi} untuk Android. Ini cuma game. Di jalan sungguhan, pelan-pelan saja.</p>
      </div>
    </footer>
  );
}
