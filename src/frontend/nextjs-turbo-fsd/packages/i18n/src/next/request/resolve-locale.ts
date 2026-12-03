import { cookies, headers } from 'next/headers';

import { isLocale, matchLocale, parseAcceptLanguage } from '../../core';
import type { I18nConfig } from '../../core';

/** Locale of the current request: the cookie if valid, else the best `Accept-Language` match, else the default. */
export async function resolveRequestLocale(config: I18nConfig): Promise<string> {
  const cookieLocale = (await cookies()).get(config.cookie.name)?.value;
  if (isLocale(config.locales, cookieLocale)) return cookieLocale;

  const requested = parseAcceptLanguage((await headers()).get('accept-language'));
  return matchLocale(requested, config.locales, config.defaultLocale);
}
