import type { JsonObject } from '../../types';
import type { ErrorCode } from './error-code';

/** One invalid input field. */
export interface FieldError {
  /** Dotted path of the field, e.g. `title` or `items.0.quantity`. */
  field: string;
  /** Machine-readable reason, e.g. `required`, `too_long`. */
  code: string;
  /** Developer-facing explanation. Not for end users: translate `code` instead. */
  message?: string;
}

/**
 * The error contract, the same over every transport (HTTP, Server Actions, WebSocket, queues…).
 * Each transport adapter maps it to its own wire format; clients only ever handle this shape.
 */
export interface ContractError {
  /** Stable machine-readable code. Clients branch and translate on this. */
  code: ErrorCode;
  /** Developer-facing explanation, in English. Never shown to end users. */
  message?: string;
  /** Per-field problems, for `validation_failed`. */
  fields?: FieldError[];
  /** Correlates the error with server logs. */
  traceId?: string;
  /** Extra machine-readable data (e.g. `retryAfter`). Must be JSON-serializable. */
  meta?: JsonObject;
}
