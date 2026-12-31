import type { InfoApk } from '@/lib/apk';
import { SITUS } from '@/lib/situs';
import { Panah } from './Panah';

/** Tombol unduh. Selalu berupa rambu kuning, di mana pun munculnya. */
export function Unduh({ apk, ringkas = false }: { apk: InfoApk; ringkas?: boolean }) {
  return (
    <a className={ringkas ? 'rambu kuning unduh ringkas' : 'rambu kuning unduh'} href={apk.href} download>
      <Panah arah="bawah" />
      <span>
        <strong>Unduh APK</strong>
        <small>
          {`Versi\u00a0${SITUS.versi}`}
          {apk.mb && `, ${apk.mb.replace(' ', '\u00a0')}`}
          {!ringkas && ', Android\u00a010+'}
        </small>
      </span>
    </a>
  );
}
