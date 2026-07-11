import Link from 'next/link';

export function RehabSyncMark({ inverse = false }: { inverse?: boolean }) {
  const dark = inverse ? '#FFFFFF' : '#0F172A';
  const teal = inverse ? '#5EEAD4' : '#0D9488';

  return (
    <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`rehabsync-mark-${inverse ? 'inverse' : 'default'}`} x1="7" y1="8" x2="41" y2="41">
          <stop stopColor={inverse ? '#5EEAD4' : '#0F766E'} />
          <stop offset=".58" stopColor="#0D9488" />
          <stop offset="1" stopColor={inverse ? '#FFFFFF' : '#5EEAD4'} />
        </linearGradient>
      </defs>
      <path
        d="M16.1 9.5h16.2c5.9 0 10.2 4 10.2 9.6 0 4.1-2.3 7.4-5.9 8.9l6.2 10.5H31.9l-5.2-9.2h-3.8l-6.8 9.2H5.3l10.8-14.7h14.8c2.5 0 4.3-1.7 4.3-4.2 0-2.4-1.8-4.1-4.3-4.1H19.4l-7.7 10.4L5.2 20l10.9-10.5Z"
        fill={`url(#rehabsync-mark-${inverse ? 'inverse' : 'default'})`}
      />
      <path d="M15.2 30.7 9.4 38.5h10.7l5.8-7.8H15.2Z" fill={teal} opacity=".92" />
      <path d="M30.1 29.2h-5.6l5.4 9.3h10.9l-6.6-10.9a13 13 0 0 1-4.1 1.6Z" fill={dark} opacity={inverse ? '.9' : '.96'} />
    </svg>
  );
}

export default function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="mkt-brand-logo" aria-label="RehabSync home">
      <span className="mkt-brand-mark">
        <RehabSyncMark inverse={inverse} />
      </span>
      <span className="mkt-brand-word" style={{ color: inverse ? '#fff' : 'var(--mkt-dark)' }}>
        Rehab<span style={{ color: inverse ? 'var(--mkt-primary-light)' : 'var(--mkt-primary)' }}>Sync</span>
      </span>
    </Link>
  );
}
