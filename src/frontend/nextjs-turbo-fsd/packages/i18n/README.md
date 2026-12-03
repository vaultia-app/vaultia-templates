# @packages/i18n

Drop-in internationalization for Next.js apps, built on [next-intl](https://next-intl.dev). An app declares its locales and messages; this package handles locale detection, the locale cookie, message loading, the client provider, locale switching, and message validation.

By default the locale is stored in a cookie and URLs carry no locale prefix; set `localePrefix` to put it in the URL instead (see [Locale in the URL](#locale-in-the-url)). Message files follow the [Sveltia CMS localization conventions](https://github.com/sveltia/sveltia-cms/blob/main/src/lib/locales/README.md).

## Set up an app

1. **Declare the locales** in `src/shared/i18n/i18n.config.ts`:

   ```ts
   import { defineI18n } from '@packages/i18n';

   export default defineI18n({
     locales: ['en-US', 'vi-VN'],
     defaultLocale: 'en-US',
     messages: {
       'en-US': () => import('./generated/en-US'),
       'vi-VN': () => import('./generated/vi-VN')
     }
   });
   ```

2. **Write the messages** in `src/shared/locales/<locale>/<namespace>.yaml` (see [Message files](#message-files)).

3. **Register the plugin** in `next.config.ts`:

   ```ts
   import { withI18n } from '@packages/i18n/plugin';

   export default withI18n(nextConfig, { config: './src/shared/i18n/i18n.config.ts' });
   ```

4. **Register the provider** in the root layout:

   ```tsx
   import { getLocale, I18nProvider } from '@packages/i18n/server';

   export default async function RootLayout({ children }: { children: React.ReactNode }) {
     return (
       <html lang={await getLocale()}>
         <body>
           <I18nProvider>{children}</I18nProvider>
         </body>
       </html>
     );
   }
   ```

5. **Generate the message modules** before `dev`, `build`, and `typecheck`:

   ```json
   "messages:build": "i18n-messages build",
   "messages:watch": "i18n-messages watch"
   ```

   The defaults are `--config src/shared/i18n/i18n.config.ts`, `--locales src/shared/locales`, and `--out <config dir>/generated`. Add the output folder to `.gitignore`.

Then use next-intl as usual: `useTranslations('todos')` in Client Components, `await getTranslations('todos')` in Server Components. TypeScript rejects unknown keys and missing ICU arguments. Navigate with `Link`, `useRouter`, `usePathname`, and `redirect` from `@packages/i18n/navigation`, not from Next: they add the locale prefix when there is one (ESLint enforces this).

## API

| Entry                       | Exports                                                                                  | Runs in           |
| --------------------------- | ---------------------------------------------------------------------------------------- | ----------------- |
| `@packages/i18n`            | `defineI18n`, `isLocale`, `matchLocale`, `parseAcceptLanguage`, `toLocaleOptions`, types | anywhere          |
| `@packages/i18n/plugin`     | `withI18n(nextConfig, { config })`                                                       | `next.config.ts`  |
| `@packages/i18n/server`     | `I18nProvider`, `getLocale`, `setRouteLocale`, `localizePath`                            | Server Components |
| `@packages/i18n/client`     | `useLocaleSwitcher()`, `useLocaleOptions()`                                              | Client Components |
| `@packages/i18n/navigation` | `Link`, `redirect`, `permanentRedirect`, `useRouter`, `usePathname`, `getPathname`       | anywhere          |
| `@packages/i18n/proxy`      | `i18nProxy`                                                                              | `proxy.ts`        |
| `i18n-messages` (bin)       | `build`, `check`, `watch`                                                                | CLI               |

`useLocaleSwitcher()` is headless: it returns `{ locale, options, pending, switchTo }`, and the app renders it with its own UI kit.

### `defineI18n` options

| Option          | Default                                        | Purpose                                                                                                              |
| --------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `locales`       | required                                       | Locale codes (BCP 47 with region: `en-US`, `vi-VN`). Each one is a folder under the locales directory.               |
| `defaultLocale` | required                                       | Used when neither the cookie nor `Accept-Language` matches.                                                          |
| `sourceLocale`  | `defaultLocale`                                | Locale every translation mirrors.                                                                                    |
| `messages`      | required                                       | One loader per locale.                                                                                               |
| `names`         | each language's own name (`Intl.DisplayNames`) | Labels for the language picker. "English", not "American English", unless two locales share a language.              |
| `localePrefix`  | `'never'`                                      | `'never'`, `'always'`, or `'as-needed'`: whether URLs carry the locale. See [Locale in the URL](#locale-in-the-url). |
| `cookie`        | `{ name: 'NEXT_LOCALE', maxAge: 1 year }`      | Locale cookie.                                                                                                       |

## How it works

```
src/
├── core/      Framework-free: defineI18n, Accept-Language parsing, locale matching, types
├── next/
│   ├── plugin/      withI18n: registers request-config with next-intl and aliases @i18n/app-config to the app's config
│   ├── app-config/  The only module that reads the app's config (through the alias)
│   ├── routing/     the app's config as next-intl routing (locales, localePrefix, cookie)
│   ├── navigation/  locale-aware Link, router, redirect (next-intl createNavigation)
│   ├── proxy/       i18nProxy: next-intl middleware with a prefix, a pass-through without
│   ├── request/     next-intl request config: locale = URL → cookie → Accept-Language → default; loads messages
│   ├── actions/     switchLocale server action: sets the cookie
│   ├── server/      I18nProvider, setRouteLocale, localizePath
│   └── client/      useLocaleSwitcher, useLocaleOptions
└── cli/       i18n-messages: read locale folders → checks → render → write
```

The CLI writes `<locale>.ts` for each locale and `next-intl.d.ts`, which types next-intl's `AppConfig` from the app's config and source messages.

## Locale in the URL

`localePrefix` in `defineI18n` chooses where the locale lives:

| `localePrefix`      | URLs                               | Locale comes from                                        | Live route tree       |
| ------------------- | ---------------------------------- | -------------------------------------------------------- | --------------------- |
| `'never'` (default) | `/todos`                           | cookie → `Accept-Language` → default                     | `app/(…)` at the root |
| `'always'`          | `/en-US/todos`, `/vi-VN/todos`     | the URL; bare URLs redirect (cookie → header → default)  | `app/[locale]/`       |
| `'as-needed'`       | `/todos` (default), `/vi-VN/todos` | the URL; the default locale is rewritten, not redirected | `app/[locale]/`       |

To put the locale in the URL:

1. Set `localePrefix: 'always'` (or `'as-needed'`) in `i18n.config.ts`.
2. Add `proxy.ts` at the app root. It redirects bare URLs to `/<locale>/…` (cookie → `Accept-Language` → default):

   ```ts
   export { i18nProxy as proxy } from '@packages/i18n/proxy';

   export const config = { matcher: '/((?!api|_next|_vercel|.*\\..*).*)' };
   ```

3. Move the page routes under `app/[locale]/` (for example `app/[locale]/(dashboard)/todos/page.tsx`). Its layout validates the segment and sets the request locale:

   ```tsx
   import { setRouteLocale } from '@packages/i18n/server';

   export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
     setRouteLocale((await params).locale); // 404 for an unknown locale
     return children;
   }
   ```

The root `app/layout.tsx` (`<html lang>`, providers) stays where it is and serves both modes.

Nothing else changes: `Link` and `useRouter` from `@packages/i18n/navigation` add the prefix, `useLocaleSwitcher()` moves to the same page under the new locale, and `localizePath(href)` gives the current URL of a path for `revalidatePath()`. Route Handlers stay outside `app/[locale]`; the proxy matcher skips `/api`.

## Message files

```
src/shared/locales/
├── en-US/            # Source locale
│   ├── common.yaml   # One file per namespace: useTranslations('common')
│   ├── home.yaml
│   └── todos.yaml
└── vi-VN/            # Same file names and keys as the source locale
```

- One folder per locale, named by its code (`en-US`, `vi-VN`). Inside, one YAML file per namespace; the file name is the namespace and is `snake_case`. UTF-8, LF line endings, trailing newline.
- Two-space indentation. Nested maps group related strings (`form.submit`).
- Keys are `snake_case`.
- Each file starts with a comment that says where its strings appear. A `#` comment above a key tells the translator where the string appears and what each placeholder means. **Keep every comment and do not translate it.**
- Quote a value only when YAML requires it (for example a value that starts with `{` or contains `: `).

### Writing strings

- Strings use [ICU MessageFormat](https://next-intl.dev/docs/usage/translations#rendering-icu-messages), not MessageFormat 2 as in Sveltia.
  - Variable: `Mark “{title}” as complete`. Use `{count, number}` for numbers.
  - Plural: `{count, plural, =0 {No tasks} other {# tasks}}`. Write only the plural categories the language has: Vietnamese, Japanese, Korean, and Chinese need `other` only; English needs `one` and `other`. Use an exact match such as `=0` to word one count differently.
  - Select: `{role, select, admin {Administrator} other {Member}}`
  - Rich text: `Read the <link>guide</link>` (rendered with `t.rich`).
- Keep placeholder names exactly as in the source locale. Translate only the text around them.
- Use typographic punctuation in prose: curly quotes (`“ ”`, `‘ ’`), apostrophes (`’`), the ellipsis (`…`). Use straight quotes in code and technical terms.
- Use neutral, inclusive language. Do not translate product or technology names.

### Checks

`i18n-messages check` (and `build`) fails when:

- A declared locale has no folder, a folder is not a declared locale, or a locale folder holds anything but `snake_case` `.yaml` files.
- The YAML is invalid or has a duplicate key.
- A value is not a string or a map, or a key is not `snake_case`.
- A locale is missing a source-locale key, or has a key the source locale lacks.
- A string is not valid ICU MessageFormat, or uses different arguments or tags than the source locale.

## Add a locale

1. Add its code to `locales` in the app's `i18n.config.ts`, with a loader under `messages`.
2. Copy the source locale's folder to `src/shared/locales/<code>/` and translate the values. Keep the comments.
3. Run `bun run check`.
