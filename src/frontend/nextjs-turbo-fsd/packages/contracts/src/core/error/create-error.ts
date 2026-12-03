import type { ContractError } from './contract-error';
import type { ErrorCode } from './error-code';

/** `createError('validation_failed', { fields: [{ field: 'title', code: 'required' }] })` */
export function createError(code: ErrorCode, init: Omit<ContractError, 'code'> = {}): ContractError {
  return { code, ...init };
}
