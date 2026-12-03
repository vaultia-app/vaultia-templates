import type { ZodError } from 'zod';

const FIELD_ERROR_CODE = /^[a-z][a-z0-9_]*$/;

/**
 * A schema's issues as contract field errors. Schemas set field error codes (`required`, `too_long`) as messages;
 * any other message (a library default, in English) becomes `invalid`, so users never see it.
 */
export function toFieldErrors(error: ZodError): Vaultia.FieldError[] {
  return error.issues.map((issue) => ({
    field: issue.path.join('.'),
    code: FIELD_ERROR_CODE.test(issue.message) ? issue.message : 'invalid'
  }));
}
