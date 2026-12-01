import Link from 'next/link';

import { routes } from '@/shared/config';

const NAV_ITEMS = [
  { href: routes.home(), label: 'Home' },
  { href: routes.orders(), label: 'Orders' }
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className='flex min-h-svh'>
      <aside className='w-56 shrink-0 border-r border-sidebar-border bg-sidebar p-4 text-sidebar-foreground'>
        <p className='mb-6 px-2 text-sm font-semibold'>Acme</p>
        <nav className='flex flex-col gap-1'>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className='rounded-md px-2 py-1.5 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className='flex-1 p-6'>{children}</main>
    </div>
  );
}
