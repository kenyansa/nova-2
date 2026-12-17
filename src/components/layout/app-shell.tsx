import type { ReactNode } from 'react';
import { BottomNav } from './bottom-nav';
import { HeaderNav } from './header-nav';
import { Logo } from './logo';

type AppShellProps = {
  learner: { firstName: string; lastName: string; grade: number };
  children: ReactNode;
};

export function AppShell({ learner, children }: AppShellProps) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-30 rounded-full bg-navy px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-20 border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <HeaderNav />
          <p className="text-right text-sm leading-tight font-bold text-navy">
            {learner.firstName} {learner.lastName}
            <span className="block text-xs font-medium text-ink-soft">Grade {learner.grade}</span>
          </p>
        </div>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-6xl px-4 pb-28 outline-none sm:px-6 md:pb-16"
      >
        {children}
      </main>

      <BottomNav />
    </>
  );
}
