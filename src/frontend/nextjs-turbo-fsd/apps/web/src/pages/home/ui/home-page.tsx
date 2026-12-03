import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@workspace/ui';

import { routes } from '@/shared/config';

export async function HomePage() {
  const t = await getTranslations('home');

  return (
    <Card className='max-w-md'>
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
