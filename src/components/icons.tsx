import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43zm8.03-17.46A11.3 11.3 0 0 0 12.05.72C5.8.72.7 5.81.7 12.07c0 2 .52 3.95 1.52 5.67L.6 23.62l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.03z" />
  </svg>
);

export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

export const FacebookIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21h3.1z" />
  </svg>
);

/** Lotus mark used in the logo and dividers. */
export const LotusIcon = (p: P) => (
  <svg viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M32 4c5 6 7 13 7 19s-3 11-7 13c-4-2-7-7-7-13s2-13 7-19z" />
    <path d="M25 22c-4-6-10-9-16-9 0 9 6 20 23 23" />
    <path d="M39 22c4-6 10-9 16-9 0 9-6 20-23 23" />
    <path d="M17 30c-5-1-10 0-13 2 5 4 14 5 28 4M47 30c5-1 10 0 13 2-5 4-14 5-28 4" />
  </svg>
);

/** Intricate rangoli mandala used as a decorative background element. */
export function Mandala({ className, petals = 16 }: { className?: string; petals?: number }) {
  const ring = (n: number, r: number, el: (i: number, a: number) => React.ReactNode) =>
    Array.from({ length: n }, (_, i) => <g key={`${r}-${i}`} transform={`rotate(${(360 / n) * i} 200 200)`}>{el(i, (360 / n) * i)}</g>);
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      <circle cx="200" cy="200" r="196" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="200" cy="200" r="182" strokeWidth="1.2" />
      {ring(petals * 2, 182, () => <path d="M200 18c8 10 8 20 0 30-8-10-8-20 0-30z" strokeWidth="1.2" />)}
      <circle cx="200" cy="200" r="148" strokeWidth="1" />
      {ring(petals, 148, () => <path d="M200 52c22 22 22 50 0 72-22-22-22-50 0-72z" strokeWidth="1.3" />)}
      {ring(petals, 148, () => <circle cx="200" cy="64" r="3" fill="currentColor" />)}
      <circle cx="200" cy="200" r="76" strokeWidth="1.2" />
      {ring(12, 76, () => <path d="M200 124c14 14 14 34 0 48-14-14-14-34 0-48z" strokeWidth="1.2" />)}
      <circle cx="200" cy="200" r="28" strokeWidth="1.4" />
      {ring(8, 28, () => <path d="M200 172c6 8 6 16 0 22-6-6-6-14 0-22z" strokeWidth="1.2" />)}
      <circle cx="200" cy="200" r="6" fill="currentColor" />
    </svg>
  );
}

export const TempleBell = (p: P) => (
  <svg viewBox="0 0 40 90" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="bellg" x1="0" x2="1">
        <stop offset="0" stopColor="#a87018" />
        <stop offset=".45" stopColor="#f2d98e" />
        <stop offset="1" stopColor="#855317" />
      </linearGradient>
    </defs>
    <line x1="20" y1="0" x2="20" y2="40" stroke="#c8901f" strokeWidth="1.5" strokeDasharray="3 2" />
    <circle cx="20" cy="42" r="3" fill="url(#bellg)" />
    <path d="M20 44c-9 0-11 10-11 18s-4 12-5 14h32c-1-2-5-6-5-14s-2-18-11-18z" fill="url(#bellg)" />
    <rect x="3" y="75" width="34" height="4" rx="2" fill="#a87018" />
    <circle cx="20" cy="83" r="3.5" fill="#855317" />
  </svg>
);

export const Diya = (p: P) => (
  <svg viewBox="0 0 80 70" aria-hidden="true" {...p}>
    <defs>
      <radialGradient id="glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#ffd56b" stopOpacity=".8" />
        <stop offset="1" stopColor="#ffd56b" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="clay" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#e8a352" />
        <stop offset="1" stopColor="#9a4d16" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="24" r="22" fill="url(#glow)" />
    <g className="origin-[40px_38px] animate-flicker">
      <path d="M40 8c6 9 7 16 0 30-7-14-6-21 0-30z" fill="#f7a91b" />
      <path d="M40 18c3 6 3 10 0 18-3-8-3-12 0-18z" fill="#fff4c2" />
    </g>
    <path d="M6 40c4 14 18 22 34 22s30-8 34-22c-10 4-22 6-34 6S16 44 6 40z" fill="url(#clay)" />
    <path d="M6 40c10 4 22 6 34 6s24-2 34-6" stroke="#f2d98e" strokeWidth="1.5" fill="none" />
  </svg>
);

export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-gold-500 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400 sm:w-20" />
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400 sm:w-20" />
    </div>
  );
}
