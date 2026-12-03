'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import { switchLocale } from '../actions/switch-locale';
import { useLocaleOptions } from './locale-options-context';

/** Headless language picker: render it with any UI kit. */
export function useLocaleSwitcher() {
  const locale = useLocale();
  const options = useLocaleOptions();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function switchTo(next: string) {
    if (next === locale) return;
    startTransition(async () => {
      await switchLocale(next);
      router.refresh();
    });
  }

  return { locale, options, pending, switchTo };
}
