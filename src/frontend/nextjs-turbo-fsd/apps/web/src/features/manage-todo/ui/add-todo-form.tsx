'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Input, LoadingButton, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui';
import { toast } from 'sonner';

import type { TodoPriority } from '@/entities/todo';
import { useErrorMessage } from '@/shared/lib';

import { addTodoAction } from '../api/todo-actions';

export function AddTodoForm() {
  const t = useTranslations('todos');
  const errorMessage = useErrorMessage();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TodoPriority>('medium');
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    startTransition(async () => {
      const result = await addTodoAction(trimmed, priority);
      if (!result.ok) {
        toast.error(errorMessage(result.error));
        return;
      }
      setTitle('');
      toast.success(t('form.added_toast'));
    });
  }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-2 sm:flex-row'>
      <Input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder={t('form.placeholder')}
        disabled={pending}
        aria-label={t('form.title_label')}
        className='flex-1'
      />
      <Select
        value={priority}
        onValueChange={(value) => value && setPriority(value as TodoPriority)}
        disabled={pending}
      >
        <SelectTrigger className='w-full sm:w-36' aria-label={t('form.priority_label')}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='low'>{t('priority.low')}</SelectItem>
          <SelectItem value='medium'>{t('priority.medium')}</SelectItem>
          <SelectItem value='high'>{t('priority.high')}</SelectItem>
        </SelectContent>
      </Select>
      <LoadingButton type='submit' loading={pending} loadingText={t('form.submitting')} disabled={!title.trim()}>
        {t('form.submit')}
      </LoadingButton>
    </form>
  );
}
