// Global project types (outside FSD, like next-env.d.ts). Contract types: use `Vaultia.ContractError`, `Vaultia.ActionResult<T>`… anywhere without importing.
// Types only. Values (AppError, createError, fail, ok) are imported from `@/shared/api`.
// The imports make this file a module, so the namespace is declared inside `declare global`.
import type { ContractError, ErrorCode, FieldError, KnownErrorCode, Result } from '@packages/contracts';
import type { ActionResult } from '@packages/contracts/action';
import type { ProblemDetails } from '@packages/contracts/http';

// Example `Vaultia` namespace, change if needed
declare global {
  namespace Vaultia {
    export type { ActionResult, ContractError, ErrorCode, FieldError, KnownErrorCode, ProblemDetails, Result };
  }
}
