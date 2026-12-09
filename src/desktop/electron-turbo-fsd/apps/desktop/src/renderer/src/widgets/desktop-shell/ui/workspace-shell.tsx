import type { ReactNode } from 'react';
import { DesktopShell } from '@workspace/desktop-ui';
import { Button } from '@workspace/ui';
export type Page = 'Home' | 'Settings';
export function WorkspaceShell({ page, onPageChange, collapsed, onToggle, status, children }: { page: Page; onPageChange(page: Page): void; collapsed: boolean; onToggle(): void; status: string; children: ReactNode }) {
  return <DesktopShell sidebar={collapsed ? undefined : <nav className="grid gap-1 p-2" aria-label="Workspace">{(['Home','Settings'] as const).map(name => <Button key={name} aria-current={page === name ? 'page' : undefined} variant={page === name ? 'secondary' : 'ghost'} onClick={() => onPageChange(name)}>{name}</Button>)}</nav>} toolbar={<><Button variant="ghost" aria-expanded={!collapsed} onClick={onToggle}>Sidebar</Button><span>{page}</span></>} status={status}>{children}</DesktopShell>;
}
