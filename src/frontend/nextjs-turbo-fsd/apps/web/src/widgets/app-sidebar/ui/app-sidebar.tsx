import { getTranslations } from 'next-intl/server';

import { Link } from '@packages/i18n/navigation';
import { routes } from '@/shared/config';

import { navItems } from '../model/nav-items';
import { NavLink } from './nav-link';

export async function AppSidebar() {
  const t = await getTranslations('common');

  return (
    <aside className='flex w-56 shrink-0 flex-col gap-6 border-r border-sidebar-border bg-sidebar p-4 text-sidebar-foreground'>
      <Link href={routes.home()} className='px-2 text-sm font-semibold'>
        {t('app_name')}
      </Link>
      <nav aria-label={t('nav.label')} className='flex flex-col gap-1'>
        {navItems.map((item) => (
          <NavLink key={item.href} href={item.href}>
            {t(item.labelKey)}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
