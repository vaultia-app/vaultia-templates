import type { ReactNode } from 'react';
import { Home, LayoutGrid, Settings, PanelLeft, PanelRight, Maximize2, Search } from 'lucide-react';
import { ActivityBar, DesktopShell, TabBar, TitleBar } from '@workspace/desktop-ui';
import { Button } from '@workspace/ui';
import { pages, type Layout, type Page } from '../../../shared/lib/layout';
const icons = { Home: <Home size={16}/>, Gallery: <LayoutGrid size={16}/>, Settings: <Settings size={16}/> };
export function WorkspaceShell({ layout, onChange, onPage, onClose, onSearch, onFocus, focused, status, children }: { layout: Layout; onChange(patch: Partial<Layout>): void; onPage(page: Page): void; onClose(page: Page): void; onSearch(): void; onFocus(): void; focused: boolean; status: string; children: ReactNode }) {
 const { page, sidebar, inspector, left, right, tabs } = layout;
 const isPage = (id: string): id is Page => pages.some(p => p === id);
 return <DesktopShell titlebar={<TitleBar actions={<Button variant="ghost" onClick={onSearch}><Search size={14}/> Search <span className="text-xs text-muted-foreground">⌘/Ctrl K</span></Button>}>Vaultia Desktop</TitleBar>}
 activity={<ActivityBar items={pages.map(p => ({id:p,label:p,icon:icons[p]}))} active={page} onSelect={id => {if(isPage(id)) onPage(id);}}/>}
 sidebar={sidebar ? <nav className="grid gap-1 p-2" aria-label="Workspace">{pages.map(name => <Button key={name} aria-current={page === name ? 'page' : undefined} variant={page === name ? 'secondary' : 'ghost'} onClick={() => onPage(name)}>{name}</Button>)}</nav> : undefined}
 sidebarWidth={left} onSidebarResize={width => onChange({left:width})} inspectorWidth={right} onInspectorResize={width => onChange({right:width})}
 inspector={inspector ? <div className="space-y-3 p-3"><h2 className="text-sm font-medium">Inspector</h2><p className="text-xs text-muted-foreground">Current page: {page}</p></div> : undefined}
 toolbar={<><Button variant="ghost" aria-label="Toggle sidebar" aria-expanded={sidebar} onClick={() => onChange({sidebar:!sidebar})}><PanelLeft size={16}/></Button><TabBar tabs={tabs.map(p => ({id:p,label:p,closable:p !== 'Home'}))} active={page} onSelect={id => {if(isPage(id)) onPage(id);}} onClose={id => {if(isPage(id)) onClose(id);}}/><Button variant="ghost" aria-expanded={inspector} onClick={() => onChange({inspector:!inspector})}><PanelRight size={16}/> Inspector</Button><Button variant="ghost" aria-pressed={focused} onClick={onFocus}><Maximize2 size={16}/> {focused ? 'Exit focus' : 'Focus'}</Button></>}
 status={status}>{children}</DesktopShell>;
}
