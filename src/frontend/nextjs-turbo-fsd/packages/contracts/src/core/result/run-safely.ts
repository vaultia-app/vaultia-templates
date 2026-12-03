import { createError, isAppError } from '../error';
import { fail, ok, type Result } from './result';

export interface RunSafelyOptions {
  /** Rethrows framework control-flow errors (Next.js: `unstable_rethrow` from `next/navigation`). */
  rethrow?: (error: unknown) => void;
  /** Called with errors that are not AppErrors, before they are hidden behind `internal`. Log them here. */
  onUnexpectedError?: (error: unknown) => void;
}

/**
 * Runs `body` and returns a Result. AppErrors keep their ContractError (already chosen to be public);
 * anything else becomes `internal` without details, so internals never cross the boundary.
 */
export async function runSafely<T>(body: () => Promise<T>, options: RunSafelyOptions = {}): Promise<Result<T>> {
  try {
    return ok(await body());
  } catch (error) {
    options.rethrow?.(error);
    if (isAppError(error)) return fail(error.error);
    options.onUnexpectedError?.(error);
    return fail(createError('internal'));
  }
}
