import type { ReactNode } from 'react';
import { SplitPanel } from '../split-panel';
export interface DesktopShellProps {
  children: ReactNode; titlebar?: ReactNode; activity?: ReactNode; sidebar?: ReactNode; toolbar?: ReactNode; inspector?: ReactNode; status?: ReactNode;
  sidebarWidth?: number; inspectorWidth?: number; onSidebarResize?(width: number): void; onInspectorResize?(width: number): void;
}
export function DesktopShell({ children, titlebar, activity, sidebar, toolbar, inspector, status, sidebarWidth = 208, inspectorWidth = 224, onSidebarResize, onInspectorResize }: DesktopShellProps) {
  return <div data-slot="desktop-shell" className="flex h-dvh min-h-0 flex-col overflow-hidden bg-sidebar text-foreground">
    {titlebar}
    <div className="flex min-h-0 flex-1">
      {activity}
      {sidebar != null && <><aside data-slot="desktop-sidebar" className="shrink-0 overflow-auto border-r bg-sidebar text-sidebar-foreground" style={{ width: sidebarWidth }}>{sidebar}</aside>{onSidebarResize && <SplitPanel label="Resize sidebar" value={sidebarWidth} min={160} max={360} onChange={onSidebarResize}/>}</>}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-background">
        {toolbar != null && <header data-slot="desktop-toolbar" className="flex min-h-9 shrink-0 items-center gap-2 border-b px-2">{toolbar}</header>}
        <main data-slot="desktop-content" className="min-h-0 min-w-0 flex-1 overflow-auto">{children}</main>
      </div>
      {inspector != null && <>{onInspectorResize && <SplitPanel label="Resize inspector" value={inspectorWidth} min={180} max={360} onChange={onInspectorResize} reverse/>}<aside data-slot="desktop-inspector" className="shrink-0 overflow-auto border-l" style={{ width: inspectorWidth }}>{inspector}</aside></>}
    </div>
    {status != null && <footer data-slot="desktop-status" className="shrink-0 border-t px-3 py-1 text-xs text-muted-foreground">{status}</footer>}
  </div>;
}
