import { describe, expect, test } from 'bun:test';

import { slugify } from './slugify';
import { truncate } from './truncate';

describe('slugify', () => {
  test('removes diacritics and joins words', () => {
    expect(slugify('Tiếng Việt có dấu')).toBe('tieng-viet-co-dau');
    expect(slugify('Đường Đi')).toBe('duong-di');
  });
  test('drops symbols and trims dashes', () => {
    expect(slugify('  Hello, World!  ')).toBe('hello-world');
  });
});

describe('truncate', () => {
  test('keeps short text', () => {
    expect(truncate('short', 10)).toBe('short');
  });
  test('cuts and adds the ellipsis within the limit', () => {
    expect(truncate('Hello world', 8)).toBe('Hello w…');
  });
  test('never splits an emoji', () => {
    expect(truncate('ab😀cd', 4)).toBe('ab😀…');
  });
});
