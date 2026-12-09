import type { ReactNode } from 'react';
export function TitleBar({ children, actions }: { children: ReactNode; actions?: ReactNode }) {
  return <header data-slot="title-bar" className="desktop-drag flex h-10 shrink-0 items-center justify-between gap-3 border-b px-3 text-sm font-medium">
    <div className="min-w-0 truncate">{children}</div><div className="desktop-no-drag flex items-center gap-1">{actions}</div>
  </header>;
}
