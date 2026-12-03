import type { ContractError, FieldError } from './contract-error';
import { type ErrorCode, isRetryableCode } from './error-code';

/** The error type clients throw and catch, whatever the transport. Wraps a ContractError. */
export class AppError extends Error {
  readonly error: ContractError;

  constructor(error: ContractError, options?: { cause?: unknown }) {
    super(error.message ?? error.code, options);
    this.name = 'AppError';
    this.error = error;
  }

  get code(): ErrorCode {
    return this.error.code;
  }

  get fields(): readonly FieldError[] {
    return this.error.fields ?? [];
  }

  /** True when retrying the same request may succeed. */
  get isRetryable(): boolean {
    return isRetryableCode(this.code);
  }
}

export function isAppError(value: unknown): value is AppError {
  return value instanceof AppError;
}
