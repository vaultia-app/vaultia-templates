'use client';

import { useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Checkbox } from '@workspace/ui';
import { toast } from 'sonner';

import { useErrorMessage } from '@/shared/lib';

import { toggleTodoAction } from '../api/todo-actions';

export function ToggleTodoCheckbox({ todoId, checked, label }: { todoId: string; checked: boolean; label: string }) {
  const t = useTranslations('todos.actions');
  const errorMessage = useErrorMessage();
  const [pending, startTransition] = useTransition();

  return (
    <Checkbox
      checked={checked}
      disabled={pending}
      aria-label={checked ? t('mark_incomplete', { title: label }) : t('mark_complete', { title: label })}
      onCheckedChange={() =>
        startTransition(async () => {
          const result = await toggleTodoAction(todoId);
          if (!result.ok) toast.error(errorMessage(result.error));
        })
      }
    />
  );
}
