/** Type guard for untrusted input (cookie, form value). */
export function isLocale<L extends string>(locales: readonly L[], value: unknown): value is L {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
