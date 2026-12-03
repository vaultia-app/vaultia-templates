import type { ErrorCode, FieldError } from '../core';

/**
 * HTTP wire format of a ContractError: RFC 9457 Problem Details plus the extensions `code`, `errors`,
 * `traceId`, and `meta`. Every HTTP error response uses it, with the `application/problem+json` content type.
 */
export interface ProblemDetails {
  /** URI identifying the problem type. `about:blank` when the status says it all. */
  type: string;
  /** Short English summary of the problem type. */
  title: string;
  /** HTTP status code, the same as the response status. */
  status: number;
  /** ContractError.message: developer-facing, in English. */
  detail?: string;
  /** URI of the request that failed. */
  instance?: string;
  code: ErrorCode;
  /** ContractError.fields. */
  errors?: FieldError[];
  traceId?: string;
  meta?: Record<string, unknown>;
}
