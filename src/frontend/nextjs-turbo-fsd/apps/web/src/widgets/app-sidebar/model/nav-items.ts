import { routes } from '@/shared/config';

/** Main navigation, top to bottom. `labelKey` is a key of common.yaml. */
export const navItems = [
  { href: routes.home(), labelKey: 'nav.home' },
  { href: routes.todos(), labelKey: 'nav.todos' }
] as const;
