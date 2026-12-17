import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

/** A white surface that groups related content into a labelled section. */
export function Panel({ className, ...props }: ComponentProps<'section'>) {
  return (
    <section
      className={cn('rounded-panel border border-line bg-surface p-5 sm:p-7', className)}
      {...props}
    />
  );
}
