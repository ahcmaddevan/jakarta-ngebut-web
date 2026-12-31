'use client';

import Image from 'next/image';
import { useState } from 'react';
import { TREK } from '@/lib/data';
import { Panah } from './Panah';

const km = (n: number) => n.toFixed(1).replace('.', ',');

export function PilihTrek() {
  const [i, setI] = useState(0);
  const pilih = TREK[i];

  return (
    <div className="trek">
      <div className="trek-gambar">
        <div className="bingkai">
          {TREK.map((t, n) => (
            <Image
              key={t.id}
              src={`/gambar/jalur-${t.id}.jpg`}
              alt={n === i ? `Balapan di trek ${t.nama}` : ''}
              width={1280}
              height={720}
              sizes="(max-width: 900px) 100vw, 780px"
              loading={n < 2 ? 'eager' : 'lazy'}
              data-tampil={n === i || undefined}
              aria-hidden={n !== i}
            />
          ))}
        </div>
        <p aria-live="polite">
          <strong>{pilih.nama}.</strong> {pilih.ket}
        </p>
      </div>
      <div className="rambu hijau papan-trek">
        <ul>
          {TREK.map((t, n) => (
            <li key={t.id}>
              <button type="button" aria-pressed={n === i} onClick={() => setI(n)}>
                <Panah />
                <span>{t.nama}</span>
                <span className="km">{km(t.km)} km</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
