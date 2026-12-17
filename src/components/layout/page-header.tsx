import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  children: ReactNode;
};

export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <header className="max-w-2xl py-8 sm:py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{title}</h1>
      <p className="mt-3 leading-relaxed text-ink-soft">{children}</p>
    </header>
  );
}
