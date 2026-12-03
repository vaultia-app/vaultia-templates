import { notFound } from 'next/navigation';
import type { Locale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { isLocale } from '../../core';
import { routing, usesLocalePrefix } from '../routing';

/**
 * For `app/[locale]/layout.tsx`: returns the URL's locale and sets it for the request.
 * Renders 404 for an unknown locale, and for every `[locale]` URL when `localePrefix` is `never`.
 */
export function setRouteLocale(segment: string): Locale {
  if (!usesLocalePrefix || !isLocale(routing.locales, segment)) notFound();
  setRequestLocale(segment as Locale);
  return segment as Locale;
}
