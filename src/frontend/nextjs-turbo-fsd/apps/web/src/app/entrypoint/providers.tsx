'use client';

import type { Locale } from 'next-intl';
import { ThemeProvider } from 'next-themes';
import { Toaster, UiLocaleProvider } from '@workspace/ui';

import { BreadcrumbsProvider } from '@/shared/ui';

interface ProvidersProps {
  children: React.ReactNode;
  locale: Locale;
}

export function Providers({ children, locale }: ProvidersProps) {
  return (
    <ThemeProvider attribute='class' defaultTheme='system' enableSystem disableTransitionOnChange>
      <UiLocaleProvider locale={locale}>
        <BreadcrumbsProvider>{children}</BreadcrumbsProvider>
        <Toaster />
      </UiLocaleProvider>
    </ThemeProvider>
  );
}
