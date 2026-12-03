import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';

/**
 * Shows a server's per-field errors (`validation_failed`) on a react-hook-form form.
 * Returns false when the error has no field errors, so the caller shows a general message instead.
 */
export function applyFieldErrors<T extends FieldValues>(
  error: Vaultia.ContractError,
  setError: UseFormSetError<T>
): boolean {
  const fields = error.fields ?? [];
  for (const { field, code } of fields) {
    setError(field as Path<T>, { type: 'server', message: code });
  }
  return fields.length > 0;
}
