'use client';

import * as React from 'react';
import { Check } from 'lucide-react';

import { cn } from '../lib/utils';

export interface CheckboxProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export function Checkbox({ className, checked = false, onCheckedChange, onClick, ...props }: CheckboxProps) {
  return (
    <button
      type='button'
      role='checkbox'
      aria-checked={checked}
      data-state={checked ? 'checked' : 'unchecked'}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          onCheckedChange?.(!checked);
        }
      }}
      className={cn(
        'flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input bg-background transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
        checked && 'border-primary bg-primary text-primary-foreground',
        className
      )}
      {...props}
    >
      {checked ? <Check className='size-3.5' strokeWidth={2.5} aria-hidden='true' /> : null}
    </button>
  );
}
