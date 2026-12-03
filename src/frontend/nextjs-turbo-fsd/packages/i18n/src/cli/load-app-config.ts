import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

import type { I18nConfig } from '../core';

/** Imports the app's i18n config. Message loaders stay lazy, so generated files need not exist yet. */
export async function loadAppConfig(configFile: string): Promise<I18nConfig> {
  if (!existsSync(configFile)) throw new Error(`i18n config not found: ${configFile}`);

  const module = (await import(pathToFileURL(configFile).href)) as { default?: I18nConfig };
  if (!module.default?.locales) throw new Error(`${configFile} must default-export defineI18n({ ... })`);
  return module.default;
}
