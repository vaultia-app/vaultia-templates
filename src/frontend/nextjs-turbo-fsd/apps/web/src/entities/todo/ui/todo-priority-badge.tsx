'use client';

import { useTranslations } from 'next-intl';
import { Badge } from '@workspace/ui';

import type { TodoPriority } from '../model/todo';

const PRIORITY_VARIANT: Record<TodoPriority, React.ComponentProps<typeof Badge>['variant']> = {
  low: 'secondary',
  medium: 'info',
  high: 'warning'
};

export function TodoPriorityBadge({ priority }: { priority: TodoPriority }) {
  const t = useTranslations('todos.priority');
  return <Badge variant={PRIORITY_VARIANT[priority]}>{t(priority)}</Badge>;
}
