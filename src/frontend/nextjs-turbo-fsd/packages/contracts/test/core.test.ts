import { describe, expect, test } from 'bun:test';

import { AppError, createError, isContractError, runSafely, toAppError } from '../src';

describe('toAppError', () => {
  test('maps transport failures to contract codes', () => {
    expect(toAppError(new TypeError('fetch failed')).code).toBe('network_error');
    expect(toAppError(new DOMException('aborted', 'AbortError')).code).toBe('timeout');
    expect(toAppError('boom').code).toBe('unknown');
  });

  test('keeps an AppError as is', () => {
    const error = new AppError(createError('conflict'));
    expect(toAppError(error)).toBe(error);
    expect(error.isRetryable).toBe(false);
    expect(new AppError(createError('rate_limited')).isRetryable).toBe(true);
  });
});

describe('isContractError', () => {
  test('validates the shape', () => {
    expect(isContractError(createError('not_found'))).toBe(true);
    expect(isContractError({ code: 'x', fields: [{ field: 'a' }] })).toBe(false);
  });
});

describe('runSafely', () => {
  test('wraps success and AppError failures', async () => {
    expect(await runSafely(async () => 1)).toEqual({ ok: true, data: 1 });
    const failed = await runSafely(async () => {
      throw new AppError(createError('not_found'));
    });
    expect(failed).toEqual({ ok: false, error: { code: 'not_found' } });
  });

  test('hides unexpected errors behind internal', async () => {
    const seen: unknown[] = [];
    const result = await runSafely(
      async () => {
        throw new Error('db password leaked');
      },
      { onUnexpectedError: (error) => seen.push(error) }
    );
    expect(result).toEqual({ ok: false, error: { code: 'internal' } });
    expect(seen).toHaveLength(1);
  });

  test('lets the framework rethrow control-flow errors', async () => {
    const redirect = new Error('NEXT_REDIRECT');
    const run = runSafely(
      async () => {
        throw redirect;
      },
      {
        rethrow: (error) => {
          if (error === redirect) throw error;
        }
      }
    );
    expect(run).rejects.toBe(redirect);
  });
});
