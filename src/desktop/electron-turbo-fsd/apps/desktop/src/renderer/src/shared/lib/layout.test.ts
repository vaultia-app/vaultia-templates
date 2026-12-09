import { expect, test } from 'vitest';
import { initialLayout, parseLayout } from './layout';
test('invalid or obsolete data falls back safely', () => { expect(parseLayout('{')).toEqual(initialLayout); expect(parseLayout(JSON.stringify({...initialLayout, left: -1}))).toEqual(initialLayout); });
test('restores active page and deduplicates tabs', () => { expect(parseLayout(JSON.stringify({...initialLayout, page:'Gallery',tabs:['Home','Home']})).tabs).toEqual(['Home','Gallery']); });
