import { useEffect, useState } from 'react';
import { HomePage } from '../pages/home';
import { GalleryPage } from '../pages/gallery';
import { SettingsPage } from '../pages/settings';
import { WorkspaceShell } from '../widgets/desktop-shell';
import { SearchDialog } from '../features/global-search';
import { getAppInfo } from '../shared/api';
import { initialLayout, readLayout, saveLayout, type Layout, type Page } from '../shared/lib/layout';
export function App() {
 const [layout, setLayout] = useState(readLayout);
 const [info, setInfo] = useState('Loading…');
 const [search, setSearch] = useState(false);
 const [beforeFocus, setBeforeFocus] = useState<Pick<Layout,'sidebar'|'inspector'> | null>(null);
 const toggleFocus = () => { if (beforeFocus) { patch(beforeFocus); setBeforeFocus(null); } else { setBeforeFocus({sidebar:layout.sidebar,inspector:layout.inspector}); patch({sidebar:false,inspector:false}); } };
 const patch = (value: Partial<Layout>) => setLayout(old => ({...old,...value}));
 const openPage = (page: Page) => setLayout(old => ({...old,page,tabs:old.tabs.includes(page)?old.tabs:[...old.tabs,page]}));
 const closePage = (page: Page) => { if(page==='Home') return; setLayout(old => ({...old,tabs:old.tabs.filter(p=>p!==page),page:old.page===page?'Home':old.page})); };
 useEffect(() => { void getAppInfo().then(x => setInfo(x.name+' · '+x.version)).catch(()=>setInfo('Unavailable')); }, []);
 useEffect(() => { const media=matchMedia('(prefers-color-scheme: dark)'); const apply=()=>document.documentElement.classList.toggle('dark',layout.theme==='dark'||(layout.theme==='system'&&media.matches)); apply();media.addEventListener('change',apply);return()=>media.removeEventListener('change',apply); },[layout.theme]);
 useEffect(() => { const timer=setTimeout(()=>saveLayout(layout),150);const flush=()=>saveLayout(layout);window.addEventListener('pagehide',flush);return()=>{clearTimeout(timer);window.removeEventListener('pagehide',flush);}; },[layout]);
 useEffect(() => { const handler=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearch(x=>!x);}};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler); },[]);
 return <><WorkspaceShell layout={layout} onChange={patch} onPage={openPage} onClose={closePage} onSearch={()=>setSearch(true)} focused={beforeFocus!==null} onFocus={toggleFocus} status={info}>{layout.page==='Settings'?<SettingsPage theme={layout.theme} onTheme={theme=>patch({theme})} onReset={()=>{setBeforeFocus(null);setLayout(initialLayout);}}/>:layout.page==='Gallery'?<GalleryPage/>:<HomePage/>}</WorkspaceShell><SearchDialog open={search} onClose={()=>setSearch(false)} onSelect={openPage}/></>;
}
