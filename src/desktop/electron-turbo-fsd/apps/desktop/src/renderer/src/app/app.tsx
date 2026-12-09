import { useEffect, useState } from 'react';
import { DesktopShell } from '@workspace/desktop-ui';
import { Button } from '@workspace/ui';
import { getAppInfo } from '../shared/api';
export function App() {
  const [page, setPage] = useState('Home');
  const [info, setInfo] = useState('Loading…');
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => { void getAppInfo().then(x => setInfo(x.name + ' · ' + x.version)).catch(() => setInfo('Unavailable')); }, []);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  return <DesktopShell sidebar={collapsed ? undefined : <nav className="grid gap-1 p-2" aria-label="Workspace">{['Home','Settings'].map(name => <Button key={name} variant={page === name ? 'secondary' : 'ghost'} onClick={() => setPage(name)}>{name}</Button>)}</nav>} toolbar={<><Button variant="ghost" onClick={() => setCollapsed(x => !x)}>Sidebar</Button><span>{page}</span></>} status={info}><div className="p-6"><h1 className="text-xl font-semibold">{page}</h1>{page === 'Settings' ? <Button onClick={() => setDark(x => !x)}>{dark ? 'Light' : 'Dark'} mode</Button> : <p className="mt-3 text-muted-foreground">Start building your desktop application.</p>}</div></DesktopShell>;
}
