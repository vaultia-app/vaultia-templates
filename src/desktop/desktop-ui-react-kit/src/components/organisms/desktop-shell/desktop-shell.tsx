import type { ReactNode } from 'react';
export interface DesktopShellProps { children: ReactNode; sidebar?: ReactNode; toolbar?: ReactNode; inspector?: ReactNode; status?: ReactNode }
export function DesktopShell({ children, sidebar, toolbar, inspector, status }: DesktopShellProps) {
  return <div data-slot="desktop-shell" className="flex h-dvh min-h-0 flex-col overflow-hidden bg-background text-foreground">
    {toolbar != null && <header data-slot="desktop-toolbar" className="flex min-h-9 items-center gap-2 border-b px-2">{toolbar}</header>}
    <div className="flex min-h-0 flex-1">
      {sidebar != null && <aside data-slot="desktop-sidebar" className="w-52 shrink-0 overflow-auto border-r bg-sidebar text-sidebar-foreground">{sidebar}</aside>}
      <main data-slot="desktop-content" className="min-w-0 flex-1 overflow-auto">{children}</main>
      {inspector != null && <aside data-slot="desktop-inspector" className="w-56 shrink-0 overflow-auto border-l">{inspector}</aside>}
    </div>
    {status != null && <footer data-slot="desktop-status" className="border-t px-3 py-1 text-xs text-muted-foreground">{status}</footer>}
  </div>;
}
