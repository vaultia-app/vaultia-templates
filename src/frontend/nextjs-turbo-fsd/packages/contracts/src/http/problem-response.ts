import type { ContractError } from '../core';
import { PROBLEM_CONTENT_TYPE } from './constants';
import { type ProblemOptions, toProblem } from './to-problem';

/** A contract-conforming HTTP error response: `return problemResponse(createError('not_found'))`. */
export function problemResponse(
  error: ContractError,
  options: ProblemOptions & { headers?: HeadersInit } = {}
): Response {
  const { headers, ...problemOptions } = options;
  const problem = toProblem(error, problemOptions);
  const responseHeaders = new Headers(headers);
  responseHeaders.set('content-type', PROBLEM_CONTENT_TYPE);
  return new Response(JSON.stringify(problem), { status: problem.status, headers: responseHeaders });
}
