// next-intl request config. withI18n() registers this file with the next-intl plugin.
import type { Locale, Messages } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';

import { appConfig } from '../app-config';
import { resolveRequestLocale } from './resolve-locale';

export default getRequestConfig(async () => {
  const locale = await resolveRequestLocale(appConfig);
  const { default: messages } = await appConfig.messages[locale]!();

  // The CLI guarantees every locale has the source locale's keys and arguments; the casts only
  // bridge the generic config to the app's typed AppConfig.
  return { locale: locale as Locale, messages: messages as Messages };
});
