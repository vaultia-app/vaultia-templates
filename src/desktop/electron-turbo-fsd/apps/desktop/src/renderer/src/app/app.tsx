import { useEffect, useState } from 'react';
import { HomePage } from '../pages/home';
import { SettingsPage } from '../pages/settings';
import { WorkspaceShell, type Page } from '../widgets/desktop-shell';
import { getAppInfo } from '../shared/api';
export function App() {
  const [page, setPage] = useState<Page>('Home');
  const [info, setInfo] = useState('Loading…');
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => { void getAppInfo().then(x => setInfo(x.name + ' · ' + x.version)).catch(() => setInfo('Unavailable')); }, []);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  return <WorkspaceShell page={page} onPageChange={setPage} collapsed={collapsed} onToggle={() => setCollapsed(x => !x)} status={info}>{page === 'Settings' ? <SettingsPage dark={dark} onToggle={() => setDark(x => !x)} /> : <HomePage />}</WorkspaceShell>;
}
