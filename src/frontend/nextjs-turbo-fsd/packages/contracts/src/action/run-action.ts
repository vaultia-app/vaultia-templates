import { runSafely, type RunSafelyOptions } from '../core';
import type { ActionResult } from './action-result';

/** Runs a Server Action body and returns an ActionResult. See runSafely for the error policy. */
export function runAction<T>(body: () => Promise<T>, options?: RunSafelyOptions): Promise<ActionResult<T>> {
  return runSafely(body, options);
}
