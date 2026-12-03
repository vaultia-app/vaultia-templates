import type { I18nConfig, LocaleOption } from './types';

function languageOf(locale: string): string {
  return locale.split('-')[0] ?? locale;
}

/** Name of a language in that language, e.g. `vi-VN` → "Tiếng Việt". */
function ownName(locale: string, tag: string): string {
  try {
    return new Intl.DisplayNames([locale], { type: 'language' }).of(tag) ?? locale;
  } catch {
    return locale;
  }
}

/**
 * Language picker entries. A locale is named by its language alone ("English", not "American English")
 * unless another locale shares that language (`en-US` and `en-GB`), which keeps the regional name.
 */
export function toLocaleOptions(config: I18nConfig): LocaleOption[] {
  const languages = config.locales.map(languageOf);
  const isUnique = (language: string) => languages.filter((other) => other === language).length === 1;

  return config.locales.map((code) => {
    const language = languageOf(code);
    return { code, name: config.names[code] ?? ownName(code, isUnique(language) ? language : code) };
  });
}
