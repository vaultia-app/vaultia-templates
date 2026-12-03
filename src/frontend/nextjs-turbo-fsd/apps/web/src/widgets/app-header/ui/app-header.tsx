import { LocaleSwitcher } from '@/features/switch-locale';

/** Top bar of every dashboard screen: app-wide controls on the right (language; later the user menu). */
export function AppHeader() {
  return (
    <header className='flex h-14 shrink-0 items-center justify-end gap-2 border-b border-border px-6'>
      <LocaleSwitcher className='w-40' />
    </header>
  );
}
