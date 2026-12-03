'use client';

import { useTranslations } from 'next-intl';
import { useLocaleSwitcher } from '@packages/i18n/client';
import { cn, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui';

export function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations('common.language');
  const { locale, options, pending, switchTo } = useLocaleSwitcher();

  return (
    <Select value={locale} disabled={pending} onValueChange={(value) => value && switchTo(value)}>
      <SelectTrigger className={cn('w-full', className)} aria-label={t('label')}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map(({ code, name }) => (
          <SelectItem key={code} value={code}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
