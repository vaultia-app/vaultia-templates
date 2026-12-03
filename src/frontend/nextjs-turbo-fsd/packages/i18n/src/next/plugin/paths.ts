import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REQUEST_CONFIG_FILE = fileURLToPath(new URL('../request/request-config.ts', import.meta.url));

/** Turbopack aliases must be relative to the app root and use forward slashes. */
export function toRelativeAliasPath(cwd: string, file: string): string {
  const relative = path.relative(cwd, path.resolve(cwd, file)).replace(/\\/g, '/');
  return relative.startsWith('.') ? relative : `./${relative}`;
}

/** The package's next-intl request config, relative to the app root. */
export function requestConfigPath(cwd: string): string {
  return toRelativeAliasPath(cwd, REQUEST_CONFIG_FILE);
}
