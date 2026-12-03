'use client';

import * as React from 'react';

// BCP 47 tags, matching the app's locale codes.
export type UiLocaleCode = 'en-US' | 'vi-VN';

const UiLocaleContext = React.createContext<UiLocaleCode>('en-US');

export function UiLocaleProvider({ locale = 'en-US', children }: { locale?: UiLocaleCode; children: React.ReactNode }) {
  return <UiLocaleContext.Provider value={locale}>{children}</UiLocaleContext.Provider>;
}

export function useUiLocale(): UiLocaleCode {
  return React.useContext(UiLocaleContext);
}
