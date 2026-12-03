function languageOf(tag: string): string {
  return tag.toLowerCase().split('-')[0] ?? '';
}

/**
 * First supported locale for the requested tags (best first).
 * Each tag matches exactly first, then by its language subtag (`en-GB` → `en-US`).
 */
export function matchLocale<L extends string>(requested: readonly string[], locales: readonly L[], fallback: L): L {
  for (const tag of requested) {
    const exact = locales.find((locale) => locale.toLowerCase() === tag.toLowerCase());
    if (exact) return exact;
    const sameLanguage = locales.find((locale) => languageOf(locale) === languageOf(tag));
    if (sameLanguage) return sameLanguage;
  }
  return fallback;
}
