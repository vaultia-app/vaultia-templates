import { env } from '../config';

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Thin fetch wrapper. Works in Server Components, Server Actions and the browser. */
export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(new URL(path, env.apiUrl), {
    ...init,
    headers: { 'content-type': 'application/json', ...init?.headers }
  });
  if (!response.ok) {
    throw new ApiError(response.status, `${init?.method ?? 'GET'} ${path} failed with ${response.status}`);
  }
  return (await response.json()) as T;
}
