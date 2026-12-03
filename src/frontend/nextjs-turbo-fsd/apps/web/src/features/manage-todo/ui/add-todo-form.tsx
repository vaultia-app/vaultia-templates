'use client';

import { useId } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { Input, LoadingButton, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui';
import { toast } from 'sonner';

import { TODO_PRIORITIES } from '@/entities/todo';
import { applyFieldErrors, useErrorMessage, useFieldErrorMessage } from '@/shared/lib';

import { addTodoAction } from '../api/todo-actions';
import { type AddTodoInput, addTodoSchema, type AddTodoValues } from '../model/add-todo-schema';

export function AddTodoForm() {
  const t = useTranslations('todos');
  const errorMessage = useErrorMessage();
  const fieldErrorMessage = useFieldErrorMessage();
  const titleErrorId = useId();

  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<AddTodoInput, unknown, AddTodoValues>({
    resolver: zodResolver(addTodoSchema),
    defaultValues: { title: '', priority: 'medium' }
  });

  async function onSubmit(values: AddTodoValues) {
    const result = await addTodoAction(values);
    if (!result.ok) {
      // Field problems go next to their field; anything else is a toast.
      if (!applyFieldErrors(result.error, setError)) toast.error(errorMessage(result.error));
      return;
    }
    reset({ title: '', priority: values.priority });
    toast.success(t('form.added_toast'));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className='flex flex-col gap-2 sm:flex-row sm:items-start'>
      <div className='flex flex-1 flex-col gap-1'>
        <Input
          {...register('title')}
          placeholder={t('form.placeholder')}
          readOnly={isSubmitting}
          aria-label={t('form.title_label')}
          aria-invalid={errors.title ? true : undefined}
          aria-describedby={errors.title ? titleErrorId : undefined}
          className='aria-invalid:border-destructive'
        />
        {errors.title && (
          <p id={titleErrorId} role='alert' className='text-sm text-destructive'>
            {fieldErrorMessage(errors.title.message)}
          </p>
        )}
      </div>
      <Controller
        control={control}
        name='priority'
        render={({ field }) => (
          <Select value={field.value} onValueChange={(value) => value && field.onChange(value)} disabled={isSubmitting}>
            <SelectTrigger className='w-full sm:w-36' aria-label={t('form.priority_label')}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TODO_PRIORITIES.map((priority) => (
                <SelectItem key={priority} value={priority}>
                  {t(`priority.${priority}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      <LoadingButton type='submit' loading={isSubmitting} loadingText={t('form.submitting')}>
        {t('form.submit')}
      </LoadingButton>
    </form>
  );
}
