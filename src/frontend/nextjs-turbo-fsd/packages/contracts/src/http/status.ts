import type { ErrorCode, KnownErrorCode } from '../core';
import { isKnownErrorCode } from '../core';

const CODE_BY_STATUS: Readonly<Record<number, KnownErrorCode>> = {
  400: 'bad_request',
  401: 'unauthenticated',
  403: 'forbidden',
  404: 'not_found',
  408: 'timeout',
  409: 'conflict',
  422: 'validation_failed',
  429: 'rate_limited',
  500: 'internal',
  502: 'service_unavailable',
  503: 'service_unavailable',
  504: 'timeout'
};

const STATUS_BY_CODE: Readonly<Record<KnownErrorCode, number>> = {
  bad_request: 400,
  validation_failed: 422,
  unauthenticated: 401,
  forbidden: 403,
  not_found: 404,
  conflict: 409,
  rate_limited: 429,
  internal: 500,
  service_unavailable: 503,
  timeout: 504,
  network_error: 503,
  unknown: 500
};

const TITLE_BY_CODE: Readonly<Record<KnownErrorCode, string>> = {
  bad_request: 'Bad request',
  validation_failed: 'Validation failed',
  unauthenticated: 'Authentication required',
  forbidden: 'Forbidden',
  not_found: 'Not found',
  conflict: 'Conflict',
  rate_limited: 'Too many requests',
  internal: 'Internal server error',
  service_unavailable: 'Service unavailable',
  timeout: 'Request timed out',
  network_error: 'Network request failed',
  unknown: 'Unexpected error'
};

/** Fallback code when a response carries no `code`. */
export function codeForStatus(status: number): KnownErrorCode {
  return CODE_BY_STATUS[status] ?? (status >= 500 ? 'internal' : status >= 400 ? 'bad_request' : 'unknown');
}

/** Status a server should send for a code. Domain codes default to 400 unless given explicitly. */
export function statusForCode(code: ErrorCode): number {
  return isKnownErrorCode(code) ? STATUS_BY_CODE[code] : 400;
}

export function titleForCode(code: ErrorCode): string {
  return isKnownErrorCode(code) ? TITLE_BY_CODE[code] : 'Error';
}
