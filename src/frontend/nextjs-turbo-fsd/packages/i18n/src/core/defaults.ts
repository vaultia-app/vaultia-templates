import type { LocaleCookieOptions } from './types';

export const DEFAULT_COOKIE: LocaleCookieOptions = {
  name: 'NEXT_LOCALE',
  maxAge: 60 * 60 * 24 * 365
};
