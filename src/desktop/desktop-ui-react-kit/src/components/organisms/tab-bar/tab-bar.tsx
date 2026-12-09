import { useRef } from 'react';
import { Button } from '@workspace/ui';
export interface WorkspaceTab { id: string; label: string; closable?: boolean }
export function TabBar({ tabs, active, onSelect, onClose }: { tabs: readonly WorkspaceTab[]; active: string; onSelect(id: string): void; onClose(id: string): void }) {
  const refs = useRef(new Map<string, HTMLButtonElement>());
  return <div data-slot="tab-bar" role="tablist" aria-label="Open pages" className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-1">
    {tabs.map((tab, i) => <div key={tab.id} className={`flex shrink-0 items-center rounded-md ${tab.id === active ? 'bg-accent' : ''}`}>
      <button ref={el => { if (el) refs.current.set(tab.id, el); else refs.current.delete(tab.id); }} role="tab" aria-selected={tab.id === active} tabIndex={tab.id === active ? 0 : -1} className="rounded-md px-2 py-1 text-xs outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring" onClick={() => onSelect(tab.id)} onKeyDown={e => { const next = e.key === 'ArrowRight' ? tabs[(i+1)%tabs.length] : e.key === 'ArrowLeft' ? tabs[(i+tabs.length-1)%tabs.length] : e.key === 'Home' ? tabs[0] : e.key === 'End' ? tabs[tabs.length-1] : undefined; if (next) { e.preventDefault(); onSelect(next.id); refs.current.get(next.id)?.focus(); } }}>{tab.label}</button>
      {tab.closable && <Button variant="ghost" size="icon-sm" aria-label={`Close ${tab.label}`} onClick={() => onClose(tab.id)}>×</Button>}
    </div>)}
  </div>;
}
