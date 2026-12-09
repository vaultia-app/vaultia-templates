import { expect, test } from 'vitest';
import { getAppInfo } from './get-app-info';
test('returns adapter data', () => { expect(getAppInfo({ get: () => ({ name: 'Demo', version: '1' }) })).toEqual({ name: 'Demo', version: '1' }); });
