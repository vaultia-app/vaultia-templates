'use client';

import { ThemeProvider } from 'next-themes';
import { Toaster, UiLocaleProvider } from '@workspace/ui';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute='class' defaultTheme='system' enableSystem disableTransitionOnChange>
      <UiLocaleProvider locale='en'>
        {children}
        <Toaster />
      </UiLocaleProvider>
    </ThemeProvider>
  );
}
