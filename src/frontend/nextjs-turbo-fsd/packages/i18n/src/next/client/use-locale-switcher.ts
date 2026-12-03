'use client';

import { useTransition } from 'react';
import { type Locale, useLocale } from 'next-intl';

import { switchLocale } from '../actions/switch-locale';
import { usePathname, useRouter } from '../navigation';
import { usesLocalePrefix } from '../routing';
import { useLocaleOptions } from './locale-options-context';

/** Headless language picker: render it with any UI kit. */
export function useLocaleSwitcher() {
  const locale = useLocale();
  const options = useLocaleOptions();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  function switchTo(next: string) {
    if (next === locale) return;
    startTransition(async () => {
      await switchLocale(next);
      // With a prefix the locale is in the URL: go to the same page under the new one.
      if (usesLocalePrefix) router.replace(pathname, { locale: next as Locale });
      else router.refresh();
    });
  }

  return { locale, options, pending, switchTo };
}
