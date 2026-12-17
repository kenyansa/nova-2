import Link from 'next/link';

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="Quest home"
      className="inline-flex min-h-11 items-center gap-2.5 rounded-lg"
    >
      <svg viewBox="0 0 48 48" className="size-9" aria-hidden="true">
        <g fill="none" strokeWidth="7" strokeLinejoin="round">
          <path d="M24 6 L39.6 15 V33" className="stroke-sun" />
          <path d="M39.6 33 L24 42 L8.4 33" className="stroke-neutral" />
          <path d="M8.4 33 V15 L24 6" className="stroke-strength" />
        </g>
      </svg>
      <span className="text-xl font-extrabold tracking-tight text-navy">Quest</span>
    </Link>
  );
}
