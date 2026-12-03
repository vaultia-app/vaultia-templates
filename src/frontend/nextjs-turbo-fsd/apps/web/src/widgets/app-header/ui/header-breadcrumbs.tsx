'use client';

import { useTranslations } from 'next-intl';

import { Breadcrumbs, useBreadcrumbs } from '@/shared/ui';

/** The trail the current page published with <SetBreadcrumbs>. */
export function HeaderBreadcrumbs() {
  const t = useTranslations('common.breadcrumb');
  return <Breadcrumbs items={useBreadcrumbs()} label={t('label')} />;
}
