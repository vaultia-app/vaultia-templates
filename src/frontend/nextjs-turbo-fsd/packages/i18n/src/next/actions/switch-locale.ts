'use server';

import { cookies } from 'next/headers';

import { isLocale } from '../../core';
import { appConfig } from '../app-config';

/** Stores the chosen locale in the locale cookie. Ignores codes the app does not support. */
export async function switchLocale(locale: string): Promise<void> {
  if (!isLocale(appConfig.locales, locale)) return;

  (await cookies()).set(appConfig.cookie.name, locale, {
    path: '/',
    maxAge: appConfig.cookie.maxAge,
    sameSite: 'lax'
  });
}
