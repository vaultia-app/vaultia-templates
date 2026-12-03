'use client';

import { useTranslations } from 'next-intl';

/** Translates a field error code (errors.yaml → fields), falling back to `fields.invalid`. */
export function useFieldErrorMessage(): (code: string | undefined) => string | undefined {
  const t = useTranslations('errors.fields');
  return (code) => {
    if (code === undefined) return undefined;
    return t.has(code as never) ? t(code as never) : t('invalid');
  };
}
