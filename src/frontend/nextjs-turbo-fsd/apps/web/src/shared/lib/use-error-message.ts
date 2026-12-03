'use client';

import { useTranslations } from 'next-intl';

import type { ContractError } from '@packages/contracts';

/** Translates a ContractError by its `code` (locales/<locale>/errors.yaml), falling back to `errors.unknown`. */
export function useErrorMessage(): (error: Pick<ContractError, 'code'>) => string {
  const t = useTranslations('errors');
  return (error) => (t.has(error.code as never) ? t(error.code as never) : t('unknown'));
}
