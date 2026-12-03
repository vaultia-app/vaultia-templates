'use client';

import { useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { LoadingButton } from '@workspace/ui';
import { toast } from 'sonner';

import { useErrorMessage } from '@/shared/lib';

import { deleteTodoAction } from '../api/todo-actions';

export function DeleteTodoButton({ todoId }: { todoId: string }) {
  const t = useTranslations('todos.actions');
  const errorMessage = useErrorMessage();
  const [pending, startTransition] = useTransition();

  return (
    <LoadingButton
      variant='ghost'
      size='sm'
      loading={pending}
      loadingText={t('deleting')}
      className='text-muted-foreground hover:text-destructive'
      onClick={() =>
        startTransition(async () => {
          const result = await deleteTodoAction(todoId);
          if (result.ok) toast.success(t('deleted_toast'));
          else toast.error(errorMessage(result.error));
        })
      }
    >
      {t('delete')}
    </LoadingButton>
  );
}
