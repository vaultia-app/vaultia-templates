import { existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

// Layout: <localesDir>/<locale>/<namespace>.yaml, e.g. locales/vi-VN/todos.yaml.
export const EXTENSION = '.yaml';

export function localeDir(localesDir: string, locale: string): string {
  return path.join(localesDir, locale);
}

export function namespaceFile(localesDir: string, locale: string, namespace: string): string {
  return path.join(localesDir, locale, `${namespace}${EXTENSION}`);
}

export function listEntries(dir: string): string[] {
  return existsSync(dir)
    ? readdirSync(dir)
        .filter((name) => !name.startsWith('.'))
        .sort()
    : [];
}

export function isDirectory(file: string): boolean {
  return existsSync(file) && statSync(file).isDirectory();
}

/** Namespace names of one locale (its `.yaml` file names without the extension). */
export function listNamespaces(localesDir: string, locale: string): string[] {
  return listEntries(localeDir(localesDir, locale))
    .filter((name) => name.endsWith(EXTENSION))
    .map((name) => name.slice(0, -EXTENSION.length));
}
