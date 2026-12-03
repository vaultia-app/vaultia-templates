import type { ContractError } from '../core';
import type { ProblemDetails } from './problem-details';
import { statusForCode, titleForCode } from './status';

export interface ProblemOptions {
  status?: number;
  type?: string;
  title?: string;
  instance?: string;
}

/** ContractError → Problem Details. Status and title default from the code. */
export function toProblem(error: ContractError, options: ProblemOptions = {}): ProblemDetails {
  return {
    type: options.type ?? 'about:blank',
    title: options.title ?? titleForCode(error.code),
    status: options.status ?? statusForCode(error.code),
    detail: error.message,
    instance: options.instance,
    code: error.code,
    errors: error.fields,
    traceId: error.traceId,
    meta: error.meta
  };
}
