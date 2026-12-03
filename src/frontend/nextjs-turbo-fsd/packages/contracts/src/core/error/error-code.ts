import { ERROR_CODES, RETRYABLE_ERROR_CODES } from '../../constants';

export type KnownErrorCode = (typeof ERROR_CODES)[number];

/** A known code, or a domain-specific one defined by the backend. */
export type ErrorCode = KnownErrorCode | (string & {});

export function isKnownErrorCode(value: string): value is KnownErrorCode {
  return (ERROR_CODES as readonly string[]).includes(value);
}

export function isRetryableCode(code: ErrorCode): boolean {
  return (RETRYABLE_ERROR_CODES as readonly string[]).includes(code);
}
