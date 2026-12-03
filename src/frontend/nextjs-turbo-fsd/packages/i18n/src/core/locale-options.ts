import type { I18nConfig, LocaleOption } from './types';

/** Name of a language in that language, e.g. `vi` → "Tiếng Việt". */
function ownName(locale: string): string {
  try {
    return new Intl.DisplayNames([locale], { type: 'language' }).of(locale) ?? locale;
  } catch {
    return locale;
  }
}

export function toLocaleOptions(config: I18nConfig): LocaleOption[] {
  return config.locales.map((code) => ({ code, name: config.names[code] ?? ownName(code) }));
}
