/** Every priority, lowest first. Forms and validation schemas list these. */
export const TODO_PRIORITIES = ['low', 'medium', 'high'] as const;

export type TodoPriority = (typeof TODO_PRIORITIES)[number];

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: TodoPriority;
  createdAt: string;
}
