import { type ContractError, isFieldError } from '../core';
import type { JsonObject } from '../types';
import { isRecord, nonEmptyString } from '../utils';
import { codeForStatus } from './status';

/**
 * Any HTTP error body → ContractError. Tolerates partial Problem Details, plain-text and HTML bodies, and
 * servers that ignore the contract; a missing `code` is derived from the status.
 */
export function fromProblem(status: number, body: unknown): ContractError {
  const source = isRecord(body) ? body : {};
  const fields = Array.isArray(source.errors) ? source.errors.filter(isFieldError) : [];

  return {
    code: nonEmptyString(source.code) ?? codeForStatus(typeof source.status === 'number' ? source.status : status),
    message:
      nonEmptyString(source.detail) ??
      nonEmptyString(source.title) ??
      (typeof body === 'string' ? nonEmptyString(body)?.trim() : undefined),
    fields: fields.length > 0 ? fields : undefined,
    traceId: nonEmptyString(source.traceId),
    meta: isRecord(source.meta) ? (source.meta as JsonObject) : undefined
  };
}
