import type { I18nConfig } from '../core';
import { checkLayout, checkParity, checkStructure, checkSyntax } from './checks';
import { isDirectory, localeDir, namespaceFile } from './locale-files';
import { flatten, isTree, type Tree } from './message-tree';
import type { Problem } from './problem';
import { readLocale } from './read-locale';

export interface ValidationResult {
  trees: Map<string, Tree>;
  problems: Problem[];
}

/** Ids are `<namespace>.<key path>`; the namespace names the file. */
function fileResolver(localesDir: string, locale: string) {
  return (id: string) => namespaceFile(localesDir, locale, id.split('.')[0] ?? id);
}

function checkLocale(localesDir: string, locale: string, tree: Tree): Problem[] {
  const fileOf = fileResolver(localesDir, locale);
  const problems: Problem[] = [];
  for (const [namespace, content] of Object.entries(tree)) {
    if (!isTree(content)) continue;
    const file = fileOf(namespace);
    problems.push(...checkStructure(file, content), ...checkSyntax(file, flatten(content)));
  }
  return problems;
}

/** Reads every locale folder and runs all checks against the source locale. */
export function validateMessages(config: I18nConfig, localesDir: string): ValidationResult {
  const problems = checkLayout(localesDir, config.locales);
  const trees = new Map<string, Tree>();

  for (const locale of config.locales) {
    if (!isDirectory(localeDir(localesDir, locale))) continue; // Reported by checkLayout.
    const tree = readLocale(localesDir, locale, problems);
    trees.set(locale, tree);
    problems.push(...checkLocale(localesDir, locale, tree));
  }

  const source = trees.get(config.sourceLocale);
  if (source) {
    const sourceMessages = flatten(source);
    for (const [locale, tree] of trees) {
      if (locale === config.sourceLocale) continue;
      problems.push(...checkParity(fileResolver(localesDir, locale), sourceMessages, flatten(tree)));
    }
  }

  return { trees, problems };
}
