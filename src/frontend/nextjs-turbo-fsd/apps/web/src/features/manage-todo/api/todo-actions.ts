'use server';

import { revalidatePath } from 'next/cache';

import { createTodo, deleteTodo, type TodoPriority, toggleTodo } from '@/entities/todo';
import { type ActionResult, createError, fail, runAction } from '@/shared/api';
import { routes } from '@/shared/config';

export async function addTodoAction(title: string, priority: TodoPriority): Promise<ActionResult> {
  if (!title.trim()) {
    return fail(createError('validation_failed', { fields: [{ field: 'title', code: 'required' }] }));
  }
  return runAction(async () => {
    await createTodo(title, priority);
    revalidatePath(routes.todos());
  });
}

export async function toggleTodoAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    await toggleTodo(id);
    revalidatePath(routes.todos());
  });
}

export async function deleteTodoAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    await deleteTodo(id);
    revalidatePath(routes.todos());
  });
}
