import { getLocale } from 'next-intl/server';

import { getPathname } from '../navigation';

/** `href` as the current request's URL: `/todos` → `/vi-VN/todos` with a locale prefix. For revalidatePath(). */
export async function localizePath(href: string): Promise<string> {
  return getPathname({ href, locale: await getLocale() });
}
