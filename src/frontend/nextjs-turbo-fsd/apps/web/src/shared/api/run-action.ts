import { type ActionResult, runAction as runWith } from '@packages/contracts/action';
import { unstable_rethrow } from 'next/navigation';

/**
 * Wraps a Server Action body: returns `{ ok: true, data }` or `{ ok: false, error }` (ContractError).
 * redirect()/notFound() still work; unexpected errors are logged on the server and reach the client as `internal`.
 */
export function runAction<T>(body: () => Promise<T>): Promise<ActionResult<T>> {
  return runWith(body, {
    rethrow: unstable_rethrow,
    onUnexpectedError: (error) => console.error('[server action]', error)
  });
}
