'use client';

import { useEffect, useState, type ReactNode } from 'react';

/** Bilah unduh di bawah layar HP. Muncul sesudah melewati bagian atas, hilang waktu bagian pasang terlihat. */
export function BilahUnduh({ children }: { children: ReactNode }) {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const awas = ['atas', 'pasang'].map((id) => document.getElementById(id)).filter((e) => e !== null);
    const terlihat = new Set<Element>();
    const lihat = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting) terlihat.add(e.target);
        else terlihat.delete(e.target);
      }
      setTampil(terlihat.size === 0);
    });
    awas.forEach((e) => lihat.observe(e));
    return () => lihat.disconnect();
  }, []);

  return (
    <div className="bilah" data-tampil={tampil || undefined} inert={!tampil}>
      {children}
    </div>
  );
}
