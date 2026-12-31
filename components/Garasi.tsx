'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { MOBIL, NAMA_STAT } from '@/lib/data';

const AWAL = MOBIL.findIndex((m) => m.id === 'vulkan');

export function Garasi() {
  const [i, setI] = useState(AWAL);
  const rak = useRef<HTMLUListElement>(null);
  const pertama = useRef(true);
  const m = MOBIL[i];

  // Geser rak saja, bukan halamannya
  useEffect(() => {
    const el = rak.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.clientWidth) / 2, behavior: pertama.current ? 'instant' : 'smooth' });
    pertama.current = false;
  }, [i]);

  const geser = (n: number) => setI((x) => (x + n + MOBIL.length) % MOBIL.length);

  return (
    <div className="garasi">
      <div className="panggung">
        <Image
          key={m.id}
          src={`/gambar/mobil-${m.id}.jpg`}
          alt={`${m.nama}, ${m.jenis.toLowerCase()}, di garasi`}
          width={1400}
          height={750}
          sizes="(max-width: 900px) 100vw, 1000px"
        />
        <button type="button" className="geser kiri" onClick={() => geser(-1)} aria-label="Kendaraan sebelumnya">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 3 6.5 12l9 9" /></svg>
        </button>
        <button type="button" className="geser kanan" onClick={() => geser(1)} aria-label="Kendaraan berikutnya">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.5 3 9 9-9 9" /></svg>
        </button>
      </div>
      <div className="data-mobil" aria-live="polite">
        <h3>{m.nama}</h3>
        <p>
          {m.jenis}. {m.ket}
        </p>
        <dl>
          {NAMA_STAT.map((n, k) => (
            <div key={n}>
              <dt>{n}</dt>
              <dd>
                <span className="bar" style={{ '--isi': m.stat[k] } as React.CSSProperties} />
                <span className="baca">{Math.round(m.stat[k] * 100)} dari 100</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="harga">{m.koin ? `${m.koin.toLocaleString('id-ID')} koin` : 'Langsung punya dari awal'}</p>
      </div>
      <ul className="rak" ref={rak}>
        {MOBIL.map((x, n) => (
          <li key={x.id}>
            <button type="button" aria-pressed={n === i} onClick={() => setI(n)}>
              <Image src={`/gambar/mobil-${x.id}.jpg`} alt="" width={1400} height={750} sizes="150px" />
              <span>{x.nama}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
