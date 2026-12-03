'use server';

import { revalidatePath } from 'next/cache';
import { localizePath } from '@packages/i18n/server';

import { createTodo, deleteTodo, type TodoPriority, toggleTodo } from '@/entities/todo';
import { createError, fail, runAction } from '@/shared/api';
import { routes } from '@/shared/config';

export async function addTodoAction(title: string, priority: TodoPriority): Promise<Vaultia.ActionResult> {
  if (!title.trim()) {
    return fail(createError('validation_failed', { fields: [{ field: 'title', code: 'required' }] }));
  }
  return runAction(async () => {
    await createTodo(title, priority);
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
