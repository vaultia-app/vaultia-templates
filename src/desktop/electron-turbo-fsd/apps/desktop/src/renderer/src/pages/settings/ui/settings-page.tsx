import { Button } from '@workspace/ui';
export function SettingsPage({ dark, onToggle }: { dark: boolean; onToggle(): void }) { return <div className="p-6"><h1 className="mb-4 text-xl font-semibold">Settings</h1><Button onClick={onToggle}>{dark ? 'Light' : 'Dark'} mode</Button></div>; }
