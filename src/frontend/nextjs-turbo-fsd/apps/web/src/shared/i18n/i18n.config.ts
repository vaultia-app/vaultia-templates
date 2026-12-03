import { defineI18n } from '@packages/i18n';

// The app's only i18n declaration. Everything else (detection, cookie, provider, switching) lives in @packages/i18n.
export default defineI18n({
  locales: ['en-US', 'vi-VN'],
  defaultLocale: 'en-US',
  messages: {
    'en-US': () => import('./generated/en-US'),
    'vi-VN': () => import('./generated/vi-VN')
  }
});
