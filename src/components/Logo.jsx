'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * SonixaIPTV mark: three rounded sound bars (white, white, pink) on a solid teal rounded square.
 * Same drawing as public/brand/sonixa-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="sx-logo__mark">
      <rect width="64" height="64" rx="14" fill="#0b6e6a" />
      <rect x="13" y="26" width="9" height="20" rx="4.5" fill="#ffffff" />
      <rect x="27.5" y="14" width="9" height="36" rx="4.5" fill="#ffffff" />
      <rect x="42" y="22" width="9" height="28" rx="4.5" fill="#e58fbd" />
    </svg>
  );
}

/** SonixaIPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="sx-logo" aria-label="SonixaIPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="sx-logo__text">
        <span className="sx-logo__name">Sonixa</span>
        <span className="sx-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
