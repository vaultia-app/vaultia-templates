import { NextIntlClientProvider } from 'next-intl';

import { toLocaleOptions } from '../../core';
import { appConfig } from '../app-config';
import { LocaleOptionsProvider } from '../client/locale-options-context';

/**
 * Register once in the root layout. Rendered from a Server Component, NextIntlClientProvider
 * inherits the request's locale and messages, so Client Components can call useTranslations().
 */
export function I18nProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextIntlClientProvider>
      <LocaleOptionsProvider options={toLocaleOptions(appConfig)}>{children}</LocaleOptionsProvider>
    </NextIntlClientProvider>
  );
}
