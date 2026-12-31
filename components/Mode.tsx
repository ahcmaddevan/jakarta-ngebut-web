import type { ReactNode } from 'react';

// Rambu peringatan kuning. Gambarnya dibuat khusus untuk tiap mode.
const MODE: { nama: string; ket: string; gambar: ReactNode }[] = [
  {
    nama: 'Item',
    ket: 'Ambil kotak di jalan, lalu jahilin lawan pakai oli, mercon, petir, dan lainnya.',
    gambar: (
      <>
        <path d="M14 17h36v32H14z" fill="none" strokeWidth="4.5" />
        <path d="M25.5 28.5c.4-4.6 3.2-6.9 6.9-6.9 3.9 0 6.7 2.4 6.7 6 0 5.2-6.7 5.4-6.7 10.4" fill="none" strokeWidth="4.5" />
        <circle cx="32.4" cy="43.3" r="2.7" stroke="none" />
      </>
    ),
  },
  {
    nama: 'Oper bom',
    ket: 'Satu mobil bawa bom. Tabrak lawan sebelum meledak di mobilmu.',
    gambar: (
      <>
        <circle cx="29" cy="38" r="14.5" stroke="none" />
        <path d="M36 21.5h7.5v7.5" fill="none" strokeWidth="5" />
        <path d="M42 23c2-5.5 6-7.5 9-5" fill="none" strokeWidth="3" />
        <path d="m53 10 1.3 4.2 4.2 1.3-4.2 1.3L53 21l-1.3-4.2-4.2-1.3 4.2-1.3z" stroke="none" />
      </>
    ),
  },
  {
    nama: 'Kejar polisi',
    ket: 'Kabur 2 lap. Jangan sampai terkepung atau melambat.',
    gambar: (
      <>
        <path d="M19 41V31a13 13 0 0 1 26 0v10z" stroke="none" />
        <path d="M13 43.5h38V51H13z" stroke="none" />
        <path d="M32 7v6M12.5 14l4.3 4.3M51.5 14l-4.3 4.3M7 31h5M52 31h5" fill="none" strokeWidth="4" />
      </>
    ),
  },
  {
    nama: 'Eliminasi',
    ket: 'Tiap lap, yang paling belakang gugur. Sisakan dirimu.',
    gambar: (
      <>
        <path d="M12 51V17h10v34zM27 51V27h10v24z" stroke="none" />
        <path d="m43 38 11 12M54 38 43 50" fill="none" strokeWidth="4.8" />
      </>
    ),
  },
  {
    nama: 'Drift',
    ket: '2 lap tanpa lawan. Nyambungkan drift, jangan sampai nabrak.',
    gambar: (
      <>
        <path d="M20 26.5 23.8 15q.8-2.5 3.4-2.5h9.6q2.6 0 3.4 2.5L44 26.5q2.5 1 2.5 3.6V38H43v3.5h-6V38H27v3.5h-6V38h-3.5v-7.9q0-2.6 2.5-3.6z" stroke="none" />
        <path d="M24.5 24.5h15l-2.3-7.2H26.8z" fill="var(--kuning)" stroke="none" />
        <path d="M22 45c-6 3 5 5-1 10M41 45c-6 3 5 5-1 10" fill="none" strokeWidth="3.8" />
      </>
    ),
  },
  {
    nama: 'Drag 400 meter',
    ket: 'Lurus sampai habis. Oper gigi pas jarumnya di garis hijau.',
    gambar: (
      <>
        <path d="M12 47a20.5 20.5 0 1 1 40 0" fill="none" strokeWidth="5" />
        <path d="m32 43 10-15" fill="none" strokeWidth="4.5" />
        <circle cx="32" cy="43" r="4.3" stroke="none" />
      </>
    ),
  },
  {
    nama: 'Antar paket',
    ket: '8 paket sebelum waktu habis. Sering nabrak, isinya hancur.',
    gambar: (
      <>
        <path d="M32 9 52 19v25L32 54 12 44V19z" fill="none" strokeWidth="4.5" />
        <path d="m12 19 20 10 20-10M32 29v25M22 14l20 10v8" fill="none" strokeWidth="4" />
      </>
    ),
  },
  {
    nama: 'Keliling bebas',
    ket: 'Jalan santai tanpa lawan. Cari 20 koin tersembunyi di tiap trek.',
    gambar: (
      <>
        <path d="M26 54V44c0-6 13-6 13-13s-13-7-13-14v-1" fill="none" strokeWidth="6" />
        <path d="m15.5 18 10.5-11 10.5 11z" stroke="none" />
      </>
    ),
  },
];

export function Mode() {
  return (
    <ul className="mode">
      {MODE.map((m) => (
        <li key={m.nama}>
          <span className="belah" aria-hidden="true">
            <svg viewBox="0 0 64 64">{m.gambar}</svg>
          </span>
          <div>
            <h3>{m.nama}</h3>
            <p>{m.ket}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
