import { type NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';

import { routing, usesLocalePrefix } from '../routing';

const localeMiddleware = createMiddleware(routing);

/**
 * Proxy for `proxy.ts`. With a locale prefix it redirects bare URLs to `/<locale>/…` (cookie →
 * `Accept-Language` → default) and tells the request config which locale the URL carries.
 * With `localePrefix: 'never'` it lets every request through.
 */
export function i18nProxy(request: NextRequest): NextResponse {
  return usesLocalePrefix ? localeMiddleware(request) : NextResponse.next();
}
