import type { Metadata } from 'next';
import { Link } from '@packages/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@workspace/ui';

import { routes } from '@/shared/config';
import { SetBreadcrumbs } from '@/shared/ui';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('home');
  return { title: t('metadata_title') };
}

export async function HomePage() {
  const t = await getTranslations('home');
  const tCommon = await getTranslations('common');

  return (
    <Card className='max-w-md'>
      <SetBreadcrumbs items={[{ label: tCommon('nav.home') }]} />
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Link href={routes.todos()} className='text-sm text-primary hover:underline'>
          {t('view_todos')}
        </Link>
      </CardContent>
    </Card>
  );
}
