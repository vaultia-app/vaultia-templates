import { describe, expect, test } from 'bun:test';

import { createError } from '../src';
import { errorFromResponse, fromProblem, PROBLEM_CONTENT_TYPE, problemResponse, toProblem } from '../src/http';

describe('toProblem / fromProblem', () => {
  test('round-trips a ContractError', () => {
    const error = createError('validation_failed', {
      message: 'title must not be empty',
      fields: [{ field: 'title', code: 'required' }],
      traceId: 'abc'
    });
    const problem = toProblem(error);
    expect(problem).toMatchObject({ status: 422, title: 'Validation failed', code: 'validation_failed' });
    expect(fromProblem(problem.status, JSON.parse(JSON.stringify(problem)))).toEqual({ ...error, meta: undefined });
  });

  test('derives the code from the status and reads plain-text bodies', () => {
    expect(fromProblem(404, {}).code).toBe('not_found');
    expect(fromProblem(502, 'upstream down\n')).toMatchObject({
      code: 'service_unavailable',
      message: 'upstream down'
    });
  });

  test('domain codes default to 400', () => {
    expect(toProblem(createError('todo_title_taken')).status).toBe(400);
  });
});

describe('problemResponse / errorFromResponse', () => {
  test('writes and reads the wire format', async () => {
    const response = problemResponse(createError('conflict', { message: 'Title taken' }));
    expect(response.headers.get('content-type')).toBe(PROBLEM_CONTENT_TYPE);
    const error = await errorFromResponse(response);
    expect(error.status).toBe(409);
    expect(error.code).toBe('conflict');
    expect(error.message).toBe('Title taken');
  });

  test('handles a non-JSON error page', async () => {
    const error = await errorFromResponse(new Response('<html>oops</html>', { status: 500 }));
    expect(error.code).toBe('internal');
  });
});
