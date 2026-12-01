import type { Metadata } from 'next';
import { DEFAULT_THEME } from '@workspace/ui';

import { Providers } from '@/app';
import '@/app/styles/globals.css';

export const metadata: Metadata = {
  title: { default: 'Acme', template: '%s · Acme' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
