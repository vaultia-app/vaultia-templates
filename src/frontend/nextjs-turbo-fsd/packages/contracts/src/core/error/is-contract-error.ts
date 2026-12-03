import { isRecord } from '../../utils';
import type { ContractError, FieldError } from './contract-error';

export function isFieldError(value: unknown): value is FieldError {
  return isRecord(value) && typeof value.field === 'string' && typeof value.code === 'string';
}

export function isContractError(value: unknown): value is ContractError {
  return (
    isRecord(value) &&
    typeof value.code === 'string' &&
    (value.fields === undefined || (Array.isArray(value.fields) && value.fields.every(isFieldError)))
  );
}
