// `@i18n/app-config` is an alias that withI18n() points at the app's i18n.config.ts.
declare module '@i18n/app-config' {
  import type { I18nConfig } from '../../core';

  const config: I18nConfig;
  export default config;
}
