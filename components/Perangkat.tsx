'use client';

import { useEffect, useState } from 'react';

/** Di laptop: kode QR untuk membuka situs ini di HP. Di iPhone/iPad: pemberitahuan. Di Android: tidak menampilkan apa-apa. */
export function Perangkat() {
  const [qr, setQr] = useState('');
  const [ios, setIos] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) {
      setIos(true);
      return;
    }
    if (/Android/.test(ua)) return;
    let batal = false;
    import('qrcode').then((m) =>
      m.toString(location.origin, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' }).then((s) => {
        if (!batal) setQr(s);
      }),
    );
    return () => {
      batal = true;
    };
  }, []);

  if (ios) return <p className="catatan">Kamu membuka situs ini dari iPhone atau iPad. Jakarta Ngebut baru ada untuk Android.</p>;
  if (!qr) return null;
  return (
    <figure className="qr">
      <div role="img" aria-label="Kode QR menuju situs ini" dangerouslySetInnerHTML={{ __html: qr }} />
      <figcaption>Lagi di laptop? Pindai kode ini untuk membukanya di HP.</figcaption>
    </figure>
  );
}
