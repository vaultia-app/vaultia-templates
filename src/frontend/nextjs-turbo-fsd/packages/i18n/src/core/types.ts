/** A message tree: nested namespaces whose leaves are ICU MessageFormat strings. */
export interface MessageTree {
  readonly [key: string]: string | MessageTree;
}

/** Lazily imports one locale's compiled messages. */
export type MessagesLoader = () => Promise<{ default: MessageTree }>;

/**
 * Where the locale lives in the URL (next-intl's `localePrefix`):
 * - `never`: no prefix (`/todos`); the locale comes from the cookie, then `Accept-Language`.
 * - `always`: every URL has one (`/en-US/todos`); routes live under `app/[locale]` and `proxy.ts` redirects bare URLs.
 * - `as-needed`: like `always`, but the default locale has no prefix.
 */
export type LocalePrefixMode = 'never' | 'always' | 'as-needed';

export interface LocaleCookieOptions {
  /** Cookie that stores the chosen locale. Default: `NEXT_LOCALE`. */
  name: string;
  /** Lifetime in seconds. Default: one year. */
  maxAge: number;
}

/** What an app declares. */
export interface I18nOptions<L extends string> {
  /** Supported locale codes (BCP 47, Firefox convention: `en-US`, `vi`). */
  locales: readonly L[];
  /** Locale used when neither the cookie nor `Accept-Language` matches. */
  defaultLocale: NoInfer<L>;
  /** Locale every translation mirrors. Default: `defaultLocale`. */
  sourceLocale?: NoInfer<L>;
  /** One loader per locale, usually `() => import('./generated/<locale>')`. */
  messages: Record<NoInfer<L>, MessagesLoader>;
  /** Display names for the language picker. Default: each language's own name from `Intl.DisplayNames`. */
  names?: Partial<Record<NoInfer<L>, string>>;
  /** Locale in the URL. Default: `never` (cookie only). */
  localePrefix?: LocalePrefixMode;
  cookie?: Partial<LocaleCookieOptions>;
}

/** The declared options with every default applied. */
export interface I18nConfig<L extends string = string> extends Required<Omit<I18nOptions<L>, 'names' | 'cookie'>> {
  names: Partial<Record<L, string>>;
  cookie: LocaleCookieOptions;
}

/** One entry of the language picker. */
export interface LocaleOption {
  code: string;
  name: string;
}

/** Same keys as `T`, any string values: the shape every non-source locale must satisfy. */
export type WidenMessages<T> = { readonly [K in keyof T]: T[K] extends string ? string : WidenMessages<T[K]> };
