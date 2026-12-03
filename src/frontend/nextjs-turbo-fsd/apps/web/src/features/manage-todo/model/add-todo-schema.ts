import { z } from 'zod';

import { TODO_PRIORITIES } from '@/entities/todo';

export const TODO_TITLE_MAX_LENGTH = 200;

/**
 * Validates the add-todo form in the browser (react-hook-form) and again in the Server Action.
 * Messages are field error codes, translated where they are shown (errors.yaml → fields).
 */
export const addTodoSchema = z.object({
  title: z.string().trim().min(1, 'required').max(TODO_TITLE_MAX_LENGTH, 'too_long'),
  priority: z.enum(TODO_PRIORITIES, 'invalid')
});

/** What the form holds. */
export type AddTodoInput = z.input<typeof addTodoSchema>;
/** What passes validation (title trimmed). */
export type AddTodoValues = z.output<typeof addTodoSchema>;
