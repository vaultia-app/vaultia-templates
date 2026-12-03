import fsd from '@feature-sliced/steiger-plugin';
import { defineConfig } from 'steiger';

export default defineConfig([
  ...fsd.configs.recommended,
  {
    rules: {
      // Off while the app is small: slices used from Next's app/ folder (outside src/) or by one
      // page only are flagged. Turn it on once the app has a few screens to catch premature slices.
      'fsd/insignificant-slice': 'off'
    }
  },
  {
    // Data-only segment: YAML locale folders compiled by i18n-messages into shared/i18n/generated.
    // No code imports it, so it has no index.ts.
    files: ['./src/shared/locales/**'],
    rules: {
      'fsd/public-api': 'off'
    }
  }
]);
