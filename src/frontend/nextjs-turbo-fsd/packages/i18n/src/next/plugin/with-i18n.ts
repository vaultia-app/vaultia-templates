import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import { APP_CONFIG_ALIAS } from '../app-config/alias';
import { withAlias } from './aliases';
import { requestConfigPath } from './paths';

const PACKAGE_NAME = '@packages/i18n';

export interface WithI18nOptions {
  /** Path to the app's i18n config (the file that calls defineI18n), relative to the app root. */
  config: string;
}

/** Wires next-intl to this package's request config and the app's i18n config. */
export function withI18n(nextConfig: NextConfig, options: WithI18nOptions): NextConfig {
  const cwd = process.cwd();
  const withNextIntl = createNextIntlPlugin(requestConfigPath(cwd));

  const transpilePackages = [...new Set([...(nextConfig.transpilePackages ?? []), PACKAGE_NAME])];
  const withConfigAlias = withAlias({ ...nextConfig, transpilePackages }, APP_CONFIG_ALIAS, options.config, cwd);

  return withNextIntl(withConfigAlias);
}
