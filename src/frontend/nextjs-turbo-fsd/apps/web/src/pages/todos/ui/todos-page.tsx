import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import { getTodos } from '@/entities/todo';
import { AddTodoForm } from '@/features/manage-todo';
import { routes } from '@/shared/config';
import { SetBreadcrumbs } from '@/shared/ui';
import { TodoList } from '@/widgets/todo-list';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('todos');
  return { title: t('metadata_title') };
}

export async function TodosPage() {
  const t = await getTranslations('todos');
  const tCommon = await getTranslations('common');
  const todos = await getTodos();

  return (
    <section className='mx-auto flex max-w-2xl flex-col gap-6'>
      <SetBreadcrumbs items={[{ label: tCommon('nav.home'), href: routes.home() }, { label: tCommon('nav.todos') }]} />
      <h1 className='text-2xl font-semibold'>{t('title')}</h1>
      <AddTodoForm />
      <TodoList todos={todos} />
    </section>
  );
}
