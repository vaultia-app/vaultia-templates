/**
 * Stable, machine-readable error codes, independent of any transport. `snake_case`, so apps can use them
 * directly as translation keys (`errors.not_found`). Backends may add domain codes (`todo_title_taken`).
 */
export const ERROR_CODES = [
  'bad_request',
  'validation_failed',
  'unauthenticated',
  'forbidden',
  'not_found',
  'conflict',
  'rate_limited',
  'internal',
  'service_unavailable',
  'timeout',
  'network_error',
  'unknown'
] as const;

/** Codes worth retrying: the same request may succeed later. */
export const RETRYABLE_ERROR_CODES = ['network_error', 'timeout', 'rate_limited', 'service_unavailable'] as const;
