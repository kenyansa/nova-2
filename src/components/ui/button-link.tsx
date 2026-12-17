import Link, { type LinkProps } from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'sun' | 'navy' | 'outline';

const variants: Record<Variant, string> = {
  sun: 'bg-sun text-navy-deep hover:bg-sun-deep',
  navy: 'bg-navy text-white hover:bg-navy-deep',
  outline: 'border border-line bg-surface text-navy hover:border-navy',
};

type ButtonLinkProps<Route extends string> = {
  href: LinkProps<Route>['href'];
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

/** Navigation that looks like a button. Use a real `<button>` for actions. */
export function ButtonLink<Route extends string>({
  href,
  variant = 'navy',
  className,
  children,
}: ButtonLinkProps<Route>) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors',
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
