/** Panah tebal seperti di rambu penunjuk jalan. */
export function Panah({ arah = 'atas' }: { arah?: 'atas' | 'bawah' }) {
  return (
    <svg className="panah" viewBox="0 0 40 52" aria-hidden="true" style={arah === 'bawah' ? { rotate: '180deg' } : undefined}>
      <path d="M20 0 40 23l-7 6-8.5-9.8V52h-9V19.2L7 29l-7-6z" />
    </svg>
  );
}
