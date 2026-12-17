import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { toneSoft, type Tone } from './tone';

type TagProps = {
  tone?: Tone;
  children: ReactNode;
};

export function Tag({ tone = 'neutral', children }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap',
        toneSoft[tone],
      )}
    >
      {children}
    </span>
  );
}
