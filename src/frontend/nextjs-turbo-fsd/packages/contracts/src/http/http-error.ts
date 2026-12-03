import { AppError, type ContractError } from '../core';

/** An AppError that came from an HTTP response; keeps the status for logging and status-specific handling. */
export class HttpError extends AppError {
  readonly status: number;

  constructor(status: number, error: ContractError, options?: { cause?: unknown }) {
    super(error, options);
    this.name = 'HttpError';
    this.status = status;
  }
}
