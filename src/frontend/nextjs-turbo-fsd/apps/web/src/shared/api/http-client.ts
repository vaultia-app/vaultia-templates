import { toAppError } from '@packages/contracts';
import { errorFromResponse } from '@packages/contracts/http';

import { env } from '../config';

/**
 * Thin fetch wrapper. Works in Server Components, Server Actions and the browser.
 * Every failure is thrown as an AppError (HttpError for error responses) carrying a ContractError.
 */
export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(new URL(path, env.apiUrl), {
      ...init,
      headers: { 'content-type': 'application/json', accept: 'application/json', ...init?.headers }
    });
  } catch (error) {
    throw toAppError(error);
  }

  if (!response.ok) throw await errorFromResponse(response);
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
