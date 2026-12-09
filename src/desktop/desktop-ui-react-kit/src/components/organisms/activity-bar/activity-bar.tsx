import type { ReactNode } from 'react';
import { Button } from '@workspace/ui';
export interface ActivityItem { id: string; label: string; icon: ReactNode }
export function ActivityBar({ items, active, onSelect }: { items: readonly ActivityItem[]; active: string; onSelect(id: string): void }) {
  return <nav data-slot="activity-bar" aria-label="Activity" className="flex w-11 shrink-0 flex-col items-center gap-1 border-r py-2">{items.map(item => <Button key={item.id} size="icon" variant={active === item.id ? 'secondary' : 'ghost'} aria-label={item.label} title={item.label} aria-current={active === item.id ? 'page' : undefined} onClick={() => onSelect(item.id)}>{item.icon}</Button>)}</nav>;
}
