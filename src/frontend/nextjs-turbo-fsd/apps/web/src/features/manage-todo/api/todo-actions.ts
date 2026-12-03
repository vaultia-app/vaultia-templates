'use server';

import { revalidatePath } from 'next/cache';
import { localizePath } from '@packages/i18n/server';

import { createTodo, deleteTodo, toggleTodo } from '@/entities/todo';
import { createError, fail, runAction } from '@/shared/api';
import { routes } from '@/shared/config';
import { toFieldErrors } from '@/shared/lib';

import { type AddTodoInput, addTodoSchema } from '../model/add-todo-schema';

export async function addTodoAction(input: AddTodoInput): Promise<Vaultia.ActionResult> {
  // Validate again on the server: the browser check can be bypassed.
  const parsed = addTodoSchema.safeParse(input);
  if (!parsed.success) {
    return fail(createError('validation_failed', { fields: toFieldErrors(parsed.error) }));
  }
  return runAction(async () => {
    await createTodo(parsed.data.title, parsed.data.priority);
    revalidatePath(await localizePath(routes.todos()));
  });
}

export async function toggleTodoAction(id: string): Promise<Vaultia.ActionResult> {
  return runAction(async () => {
    await toggleTodo(id);
    revalidatePath(await localizePath(routes.todos()));
  });
}

export async function deleteTodoAction(id: string): Promise<Vaultia.ActionResult> {
  return runAction(async () => {
    await deleteTodo(id);
    revalidatePath(await localizePath(routes.todos()));
  });
}
