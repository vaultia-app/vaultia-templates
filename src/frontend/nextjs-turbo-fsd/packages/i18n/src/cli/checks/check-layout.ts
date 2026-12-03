import path from 'node:path';

import { EXTENSION, isDirectory, listEntries, localeDir } from '../locale-files';
import type { Problem } from '../problem';

const NAMESPACE_PATTERN = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/;

/** One folder per declared locale, nothing else; inside, only snake_case `.yaml` namespace files. */
export function checkLayout(localesDir: string, locales: readonly string[]): Problem[] {
  const problems: Problem[] = [];

  for (const locale of locales) {
    const dir = localeDir(localesDir, locale);
    if (!isDirectory(dir)) {
      problems.push({ file: dir, message: 'missing folder for a declared locale' });
      continue;
    }
    for (const name of listEntries(dir)) {
      const file = path.join(dir, name);
      if (!name.endsWith(EXTENSION) || isDirectory(file)) {
        problems.push({ file, message: `only ${EXTENSION} namespace files are allowed` });
      } else if (!NAMESPACE_PATTERN.test(name.slice(0, -EXTENSION.length))) {
        problems.push({ file, message: 'namespace file name is not snake_case' });
      }
    }
  }

  for (const name of listEntries(localesDir)) {
    if (!locales.includes(name))
      problems.push({ file: path.join(localesDir, name), message: 'not a locale declared in the i18n config' });
  }
  return problems;
}
