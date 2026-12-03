import { defineI18n } from '@packages/i18n';

// The app's only i18n declaration. Everything else (detection, cookie, provider, switching) lives in @packages/i18n.
export default defineI18n({
  locales: ['en-US', 'vi-VN'],
  defaultLocale: 'en-US',
  // 'never': /todos, locale from the cookie. For /en-US/todos see "Locale in the URL" in packages/i18n/README.md.
  localePrefix: 'never',
  messages: {
    'en-US': () => import('./generated/en-US'),
    'vi-VN': () => import('./generated/vi-VN')
  }
});
