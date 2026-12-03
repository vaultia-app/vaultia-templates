import path from 'node:path';

import type { I18nConfig } from '../core';
import type { CliOptions } from './options';
import { reportProblems } from './problem';
import { renderLocaleModule, renderSourceModule, renderTypes } from './render';
import { validateMessages } from './validate';
import { writeIfChanged } from './write-output';

/** Validates the messages and, when `write` is set, writes the generated modules. Returns false on problems. */
export function build(config: I18nConfig, options: CliOptions, write: boolean): boolean {
  const { trees, problems } = validateMessages(config, options.localesDir);
  if (problems.length > 0) {
    reportProblems(problems);
    return false;
  }

  if (!write) {
    console.log(`✔ Locale messages valid (${config.locales.join(', ')}).`);
    return true;
  }

  const files = new Map<string, string>();
  for (const [locale, tree] of trees) {
    const source = `${path.basename(options.localesDir)}/${locale}/*.yaml`;
    files.set(
      `${locale}.ts`,
      locale === config.sourceLocale
        ? renderSourceModule(source, tree)
        : renderLocaleModule(source, tree, config.sourceLocale)
    );
  }
  files.set('next-intl.d.ts', renderTypes(options.outDir, options.configFile, config.sourceLocale));

  const written = [...files].filter(([name, content]) => writeIfChanged(path.join(options.outDir, name), content));
  console.log(`✔ Locale messages valid (${config.locales.join(', ')}); ${written.length} file(s) written.`);
  return true;
}
