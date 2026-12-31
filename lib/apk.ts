import 'server-only';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITUS } from './situs';

export type InfoApk = { href: string; mb: string; sha256: string | null };

let simpan: InfoApk | undefined;

/** Ukuran dan SHA-256 dihitung dari berkas APK waktu build, jadi selalu cocok dengan yang diunduh. */
export function infoApk(): InfoApk {
  if (simpan) return simpan;
  const lokal = SITUS.apk.startsWith('/');
  const berkas = lokal ? join(process.cwd(), 'public', 'unduh', SITUS.apk.split('/').pop()!) : '';
  if (lokal && !existsSync(berkas)) throw new Error(`Berkas APK tidak ada: public${SITUS.apk}`);
  const isi = lokal ? readFileSync(berkas) : null;
  const mb = isi ? isi.length / 1e6 : SITUS.apkMB;
  simpan = {
    href: SITUS.apk,
    mb: mb ? `${Math.round(mb)} MB` : '',
    sha256: isi ? createHash('sha256').update(isi).digest('hex') : null,
  };
  return simpan;
}
