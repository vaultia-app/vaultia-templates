'use client';

import * as React from 'react';
import { Check, ChevronDown } from 'lucide-react';

import { cn } from '../lib/utils';

interface SelectContextValue {
  value: string;
  open: boolean;
  disabled: boolean;
  items: Map<string, React.ReactNode>;
  registerItem: (value: string, label: React.ReactNode) => void;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectValue: (value: string) => void;
}

const SelectContext = React.createContext<SelectContextValue | null>(null);

function useSelectContext() {
  const ctx = React.useContext(SelectContext);
  if (!ctx) throw new Error('Select components must be used inside <Select>.');
  return ctx;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export function Select({
  value: controlledValue,
  defaultValue = '',
  disabled = false,
  onValueChange,
  children
}: SelectProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const itemsRef = React.useRef(new Map<string, React.ReactNode>());
  const [, forceUpdate] = React.useReducer((x: number) => x + 1, 0);
  const rootRef = React.useRef<HTMLDivElement>(null);

  const value = controlledValue ?? uncontrolledValue;

  const registerItem = React.useCallback((itemValue: string, label: React.ReactNode) => {
    if (itemsRef.current.get(itemValue) !== label) {
      itemsRef.current.set(itemValue, label);
      forceUpdate();
    }
  }, []);

  const selectValue = React.useCallback(
    (nextValue: string) => {
      if (controlledValue === undefined) setUncontrolledValue(nextValue);
      onValueChange?.(nextValue);
      setOpen(false);
    },
    [controlledValue, onValueChange]
  );

  React.useEffect(() => {
    if (!open) return;
    function handleOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  return (
    <SelectContext.Provider
      value={{ value, open, disabled, items: itemsRef.current, registerItem, setOpen, selectValue }}
    >
      <div ref={rootRef} className='relative'>
        {children}
      </div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ className, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open, disabled, setOpen } = useSelectContext();

  return (
    <button
      type='button'
      role='combobox'
      aria-expanded={open}
      disabled={disabled}
      onClick={() => setOpen((prev) => !prev)}
      className={cn(
        'flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className='size-4 shrink-0 text-muted-foreground' aria-hidden='true' />
    </button>
  );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value, items } = useSelectContext();
  return <span className='truncate'>{items.get(value) ?? (value || placeholder)}</span>;
}

export function SelectContent({ className, children }: { className?: string; children: React.ReactNode }) {
  const { open } = useSelectContext();

  return (
    <div
      hidden={!open}
      role='listbox'
      className={cn(
        'absolute z-50 mt-1 w-full min-w-32 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md',
        !open && 'hidden',
        className
      )}
    >
      {children}
    </div>
  );
}

export function SelectItem({
  value,
  className,
  children
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { value: selectedValue, registerItem, selectValue } = useSelectContext();

  React.useEffect(() => {
    registerItem(value, children);
  }, [value, children, registerItem]);

  const isSelected = selectedValue === value;

  return (
    <button
      type='button'
      role='option'
      aria-selected={isSelected}
      onClick={() => selectValue(value)}
      className={cn(
        'flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
        isSelected && 'bg-accent/60 font-medium',
        className
      )}
    >
      <span className='truncate'>{children}</span>
      {isSelected ? <Check className='size-3.5 shrink-0' aria-hidden='true' /> : null}
    </button>
  );
}
