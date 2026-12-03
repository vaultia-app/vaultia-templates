import { getTranslations } from 'next-intl/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, cn } from '@workspace/ui';

import { type Todo, TodoPriorityBadge } from '@/entities/todo';
import { DeleteTodoButton, ToggleTodoCheckbox } from '@/features/manage-todo';

export async function TodoList({ todos }: { todos: Todo[] }) {
  const t = await getTranslations('todos');
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('tasks_title')}</CardTitle>
        <CardDescription>{t('completed_count', { completed: completedCount, total: todos.length })}</CardDescription>
      </CardHeader>
      <CardContent>
        {todos.length === 0 ? (
          <p className='py-6 text-center text-sm text-muted-foreground'>{t('empty')}</p>
        ) : (
          <ul className='divide-y divide-border'>
            {todos.map((todo) => (
              <li key={todo.id} className='flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0'>
                <div className='flex min-w-0 items-center gap-3'>
                  <ToggleTodoCheckbox todoId={todo.id} checked={todo.completed} label={todo.title} />
                  <span className={cn('truncate text-sm', todo.completed && 'text-muted-foreground line-through')}>
                    {todo.title}
                  </span>
                </div>
                <div className='flex shrink-0 items-center gap-2'>
                  <TodoPriorityBadge priority={todo.priority} />
                  <DeleteTodoButton todoId={todo.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
