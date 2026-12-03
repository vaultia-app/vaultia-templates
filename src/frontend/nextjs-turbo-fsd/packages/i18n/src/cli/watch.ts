import { watch as watchDir } from 'node:fs';

import type { I18nConfig } from '../core';
import { build } from './build';
import type { CliOptions } from './options';

const DEBOUNCE_MS = 100;

/** Builds once, then rebuilds after every change in the locales folder. Problems are reported, not fatal. */
export function watch(config: I18nConfig, options: CliOptions): void {
  build(config, options, true);

  let timer: ReturnType<typeof setTimeout> | undefined;
  watchDir(options.localesDir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => build(config, options, true), DEBOUNCE_MS);
  });
  console.log(`Watching ${options.localesDir} for changes…`);
}
