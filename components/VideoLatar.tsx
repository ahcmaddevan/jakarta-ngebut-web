'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import poster from '@/public/gambar/poster.jpg';

const AV1 = 'video/mp4; codecs="av01.0.05M.08"';

/** Rekaman asli dari dalam game. Tidak dimuat kalau HP memakai mode hemat data atau gerakan dikurangi. */
export function VideoLatar() {
  const video = useRef<HTMLVideoElement>(null);
  const [boleh, setBoleh] = useState(false);
  const [jalan, setJalan] = useState(false);
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    const hemat = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setBoleh(!hemat && !tenang);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!boleh || !v) return;
    const lihat = new IntersectionObserver(([e]) => {
      if (v.dataset.dijeda) return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    lihat.observe(v);
    return () => lihat.disconnect();
  }, [boleh]);

  const tukar = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      delete v.dataset.dijeda;
      v.play().catch(() => {});
    } else {
      v.dataset.dijeda = '1';
      v.pause();
    }
  };

  return (
    <>
      <div className="latar">
        <Image src={poster} alt="" fill sizes="(max-aspect-ratio: 1/1) 178vh, 100vw" preload fetchPriority="high" placeholder="blur" />
        {boleh && (
          <video
            ref={video}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-hidden="true"
            data-siap={siap || undefined}
            onPlaying={() => {
              setJalan(true);
              setSiap(true);
            }}
            onPause={() => setJalan(false)}
          >
            <source src="/video/ngebut-tegak-av1.mp4" type={AV1} media="(max-aspect-ratio: 2/3)" />
            <source src="/video/ngebut-tegak.mp4" type="video/mp4" media="(max-aspect-ratio: 2/3)" />
            <source src="/video/ngebut-av1.mp4" type={AV1} />
            <source src="/video/ngebut.mp4" type="video/mp4" />
          </video>
        )}
      </div>
      {boleh && (
        <button type="button" className="tombol-video" onClick={tukar} aria-label={jalan ? 'Jeda video' : 'Putar video'}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            {jalan ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>
      )}
    </>
  );
}
