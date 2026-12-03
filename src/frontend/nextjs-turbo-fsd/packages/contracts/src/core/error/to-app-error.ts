import { AppError, isAppError } from './app-error';
import type { ErrorCode } from './error-code';

function wrap(code: ErrorCode, cause: unknown): AppError {
  return new AppError({ code, message: cause instanceof Error ? cause.message : undefined }, { cause });
}

function isAbort(error: unknown): boolean {
  return error instanceof DOMException && (error.name === 'AbortError' || error.name === 'TimeoutError');
}

/**
 * Normalizes anything thrown around a request into an AppError:
 * AppError → itself, abort/timeout → `timeout`, failed fetch/socket (TypeError) → `network_error`, else `unknown`.
 */
export function toAppError(error: unknown): AppError {
  if (isAppError(error)) return error;
  if (isAbort(error)) return wrap('timeout', error);
  if (error instanceof TypeError) return wrap('network_error', error);
  return wrap('unknown', error);
}
