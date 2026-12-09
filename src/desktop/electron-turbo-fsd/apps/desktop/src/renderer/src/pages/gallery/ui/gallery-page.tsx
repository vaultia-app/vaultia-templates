import { useState } from 'react';
import { Button } from '@workspace/ui';
import { SettingsGroup, SettingsRow, TabBar } from '@workspace/desktop-ui';
export function GalleryPage() {
 const [active, setActive] = useState('overview');
 return <section className="mx-auto max-w-3xl space-y-6 p-6"><div><h1 className="text-xl font-semibold">Component gallery</h1><p className="mt-1 text-sm text-muted-foreground">Interactive desktop patterns with sample data.</p></div>
 <SettingsGroup title="Actions"><SettingsRow label="Button variants"><div className="flex flex-wrap gap-2"><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button disabled>Disabled</Button></div></SettingsRow></SettingsGroup>
 <SettingsGroup title="Workspace tabs"><div className="px-3"><TabBar tabs={[{id:'overview',label:'Overview'},{id:'details',label:'Details'}]} active={active} onSelect={setActive} onClose={() => {}}/></div><div className="p-4 text-sm">Selected: {active}</div></SettingsGroup>
 <SettingsGroup title="Shell"><SettingsRow label="Sidebar and inspector" description="Toggle using the toolbar, drag the separator or focus it and press arrow keys."><span className="text-xs text-muted-foreground">Interactive</span></SettingsRow></SettingsGroup>
 </section>;
}
