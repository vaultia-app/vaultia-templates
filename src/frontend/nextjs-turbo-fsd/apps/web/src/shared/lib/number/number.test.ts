import { describe, expect, test } from 'bun:test';

import { clamp } from './clamp';
import { roundTo } from './round-to';

describe('clamp', () => {
  test('limits to the range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(11, 0, 10)).toBe(10);
  });
});

describe('roundTo', () => {
  test('rounds without floating-point drift', () => {
    expect(roundTo(1.005, 2)).toBe(1.01);
    expect(roundTo(2.345, 1)).toBe(2.3);
    expect(roundTo(1234.5)).toBe(1235);
  });
});
