// The app's config as next-intl routing. Imported by the proxy, navigation, and server helpers.
import { defineRouting } from 'next-intl/routing';

import { appConfig } from '../app-config';

export const routing = defineRouting({
  locales: appConfig.locales,
  defaultLocale: appConfig.defaultLocale,
  localePrefix: appConfig.localePrefix,
  localeCookie: { name: appConfig.cookie.name, maxAge: appConfig.cookie.maxAge }
});

/** True when URLs carry the locale (`app/[locale]` routes are live). */
export const usesLocalePrefix = appConfig.localePrefix !== 'never';
