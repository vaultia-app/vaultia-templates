#!/usr/bin/env bun
import { build } from './build';
import { loadAppConfig } from './load-app-config';
import { parseOptions } from './options';
import { watch } from './watch';

async function main(): Promise<number> {
  const options = parseOptions(process.argv.slice(2), process.cwd());
  const config = await loadAppConfig(options.configFile);

  if (options.command === 'watch') {
    watch(config, options);
    return 0;
  }
  return build(config, options, options.command === 'build') ? 0 : 1;
}

main().then(
  (code) => {
    if (code !== 0) process.exit(code);
  },
  (error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
);
