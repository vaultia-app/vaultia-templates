'use client';

import { useTranslations } from 'next-intl';

/** Translates a ContractError by its `code` (locales/<locale>/errors.yaml), falling back to `errors.unknown`. */
export function useErrorMessage(): (error: Pick<Vaultia.ContractError, 'code'>) => string {
  const t = useTranslations('errors');
  return (error) => (t.has(error.code as never) ? t(error.code as never) : t('unknown'));
}
