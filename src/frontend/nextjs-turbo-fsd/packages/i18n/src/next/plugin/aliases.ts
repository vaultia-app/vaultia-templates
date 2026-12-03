import path from 'node:path';
import type { NextConfig } from 'next';

import { toRelativeAliasPath } from './paths';

type WebpackFn = NonNullable<NextConfig['webpack']>;

/** Adds `alias → configFile` for both Turbopack (relative path) and webpack (absolute path). */
export function withAlias(nextConfig: NextConfig, alias: string, configFile: string, cwd: string): NextConfig {
  const previousWebpack = nextConfig.webpack;

  const webpack: WebpackFn = (config, context) => {
    config.resolve ??= {};
    config.resolve.alias = { ...config.resolve.alias, [alias]: path.resolve(cwd, configFile) };
    return previousWebpack ? previousWebpack(config, context) : config;
  };

  return {
    ...nextConfig,
    turbopack: {
      ...nextConfig.turbopack,
      resolveAlias: { ...nextConfig.turbopack?.resolveAlias, [alias]: toRelativeAliasPath(cwd, configFile) }
    },
    webpack
  };
}
