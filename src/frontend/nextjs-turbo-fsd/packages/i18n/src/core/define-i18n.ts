import { DEFAULT_COOKIE } from './defaults';
import type { I18nConfig, I18nOptions } from './types';

/** Declares an app's locales. `const L` keeps the locale codes as literal types. */
export function defineI18n<const L extends string>(options: I18nOptions<L>): I18nConfig<L> {
  if (!options.locales.includes(options.defaultLocale)) {
    throw new Error(`defaultLocale "${options.defaultLocale}" is not in locales`);
  }

  return {
    locales: options.locales,
    defaultLocale: options.defaultLocale,
    sourceLocale: options.sourceLocale ?? options.defaultLocale,
    messages: options.messages,
    names: options.names ?? {},
    localePrefix: options.localePrefix ?? 'never',
    cookie: { ...DEFAULT_COOKIE, ...options.cookie }
  };
}
