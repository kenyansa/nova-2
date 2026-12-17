import { CircleHelp, House, ListChecks, type LucideIcon } from 'lucide-react';

type NavItem = {
  href: '/' | '/plan' | '/how-it-works';
  label: string;
  icon: LucideIcon;
};

/** The header and the bottom bar both use this list. */
export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', label: 'Readiness', icon: House },
  { href: '/plan', label: 'My plan', icon: ListChecks },
  { href: '/how-it-works', label: 'How it works', icon: CircleHelp },
];

/** Skill pages belong to the readiness view, so they keep it highlighted. */
export function isActiveNavItem(href: NavItem['href'], pathname: string): boolean {
  if (href === '/') {
    return pathname === '/' || pathname.startsWith('/skills');
  }

  return pathname.startsWith(href);
}
