import type { Result } from '../core';

/**
 * Return type of a Server Action. Errors thrown from a Server Action are masked in production builds,
 * so failures travel as values: `{ ok: false, error: ContractError }`.
 */
export type ActionResult<T = void> = Result<T>;
