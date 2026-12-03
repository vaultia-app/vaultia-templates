import type { ContractError } from '../error';

/** Success or a ContractError, as a value: for boundaries where thrown errors are lost or masked. */
export type Result<T = void> = { ok: true; data: T } | { ok: false; error: ContractError };

export function ok(): Result<void>;
export function ok<T>(data: T): Result<T>;
export function ok<T>(data?: T): Result<T | undefined> {
  return { ok: true, data };
}

export function fail(error: ContractError): Result<never> {
  return { ok: false, error };
}
