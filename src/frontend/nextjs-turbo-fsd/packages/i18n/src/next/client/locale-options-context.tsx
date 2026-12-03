'use client';

import { createContext, useContext } from 'react';

import type { LocaleOption } from '../../core';

const LocaleOptionsContext = createContext<readonly LocaleOption[]>([]);

export function LocaleOptionsProvider({
  options,
  children
}: {
  options: readonly LocaleOption[];
  children: React.ReactNode;
}) {
  return <LocaleOptionsContext.Provider value={options}>{children}</LocaleOptionsContext.Provider>;
}

/** The app's locales with display names, for a language picker. */
export function useLocaleOptions(): readonly LocaleOption[] {
  return useContext(LocaleOptionsContext);
}
