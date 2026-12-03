import { LocaleSwitcher } from '@/features/switch-locale';

import { HeaderBreadcrumbs } from './header-breadcrumbs';

/** Top bar of every dashboard screen: the page's breadcrumb on the left, app-wide controls on the right. */
export function AppHeader() {
  return (
    <header className='flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border px-6'>
      <HeaderBreadcrumbs />
      <LocaleSwitcher className='ml-auto w-40' />
    </header>
  );
}
