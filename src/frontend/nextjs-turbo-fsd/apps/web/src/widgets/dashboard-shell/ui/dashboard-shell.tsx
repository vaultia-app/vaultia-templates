import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

import { LocaleSwitcher } from '@/features/switch-locale';
import { routes } from '@/shared/config';

export async function DashboardShell({ children }: { children: React.ReactNode }) {
  const t = await getTranslations('common');
  const navItems = [
    { href: routes.home(), label: t('nav.home') },
    { href: routes.todos(), label: t('nav.todos') }
  ];

  return (
    <div className='flex min-h-svh'>
      <aside className='flex w-56 shrink-0 flex-col justify-between border-r border-sidebar-border bg-sidebar p-4 text-sidebar-foreground'>
        <div>
          <p className='mb-6 px-2 text-sm font-semibold'>{t('app_name')}</p>
          <nav className='flex flex-col gap-1'>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className='rounded-md px-2 py-1.5 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <LocaleSwitcher />
      </aside>
      <main className='flex-1 p-6'>{children}</main>
    </div>
  );
}
