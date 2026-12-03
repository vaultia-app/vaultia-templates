import type { Todo, TodoPriority } from '../model/todo';

// Example in-memory data so the skeleton runs without a backend.
// Replace each function body with a call through @/shared/api or @/shared/db.
const todos: Todo[] = [
  { id: 'todo_1', title: 'Review FSD layer boundaries', completed: true, priority: 'high', createdAt: '2026-12-01' },
  { id: 'todo_2', title: 'Add custom semantic tokens', completed: false, priority: 'medium', createdAt: '2026-12-02' },
  { id: 'todo_3', title: 'Wire up backend API client', completed: false, priority: 'low', createdAt: '2026-12-03' }
];

export async function getTodos(): Promise<Todo[]> {
  return [...todos];
}

export async function createTodo(title: string, priority: TodoPriority = 'medium'): Promise<Todo> {
  const todo: Todo = {
    id: `todo_${Date.now()}`,
    title: title.trim(),
    completed: false,
    priority,
    createdAt: new Date().toISOString().slice(0, 10)
  };
  todos.unshift(todo);
  return todo;
}

export async function toggleTodo(id: string): Promise<void> {
  const todo = todos.find((item) => item.id === id);
  if (todo) todo.completed = !todo.completed;
}

export async function deleteTodo(id: string): Promise<void> {
  const index = todos.findIndex((item) => item.id === id);
  if (index !== -1) todos.splice(index, 1);
}
