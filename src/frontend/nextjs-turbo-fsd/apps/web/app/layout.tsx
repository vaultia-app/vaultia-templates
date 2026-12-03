import type { Metadata } from 'next';
import { getLocale, I18nProvider } from '@packages/i18n/server';
import { DEFAULT_THEME } from '@workspace/ui';

import { Providers } from '@/app';
import '@/app/styles/globals.css';

export const metadata: Metadata = {
  title: { default: 'Acme', template: '%s · Acme' }
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();

  return (
    <html lang={locale} data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <body>
        <I18nProvider>
          <Providers locale={locale}>{children}</Providers>
        </I18nProvider>
      </body>
    </html>
  );
}
