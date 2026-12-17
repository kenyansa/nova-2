'use client';

import { useId } from 'react';
import { cn } from '@/lib/cn';

type Option<Value extends string> = {
  value: Value;
  label: string;
};

type ChoiceGroupProps<Value extends string> = {
  legend: string;
  options: readonly Option<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  /** Use `segmented` for two or three options, and `chips` when they may wrap. */
  variant?: 'segmented' | 'chips';
};

/** Picks one option from a few. Native radios provide the keyboard support. */
export function ChoiceGroup<Value extends string>({
  legend,
  options,
  value,
  onChange,
  variant = 'segmented',
}: ChoiceGroupProps<Value>) {
  const name = useId();

  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div
        className={cn(
          variant === 'segmented'
            ? 'inline-flex rounded-full border border-line bg-canvas'
            : 'flex flex-wrap gap-2',
        )}
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm font-semibold text-ink-soft transition-colors hover:text-navy has-checked:bg-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-neutral',
              variant === 'chips' && 'border border-line bg-surface has-checked:border-navy',
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
