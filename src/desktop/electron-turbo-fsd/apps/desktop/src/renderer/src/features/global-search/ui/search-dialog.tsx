import { useEffect, useRef, useState } from 'react';
import { pages, type Page } from '../../../shared/lib/layout';
export function SearchDialog({ open, onClose, onSelect }: { open: boolean; onClose(): void; onSelect(page: Page): void }) {
 const ref = useRef<HTMLDialogElement>(null);
 const [query, setQuery] = useState('');
 useEffect(() => { const dialog = ref.current; if (!dialog) return; if (open && !dialog.open) { setQuery(''); dialog.showModal(); } else if (!open && dialog.open) dialog.close(); }, [open]);
 const matches = pages.filter(p => p.toLowerCase().includes(query.toLowerCase()));
 return <dialog ref={ref} onCancel={onClose} onClose={onClose} className="m-auto w-[min(440px,90vw)] rounded-lg border bg-popover p-4 text-popover-foreground shadow-lg backdrop:bg-black/40" aria-label="Search workspace">
 <input autoFocus aria-label="Search pages" placeholder="Search pages…" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => {if(e.key === 'Enter' && matches[0]) { onSelect(matches[0]); onClose(); }}} className="w-full rounded-md border bg-background px-3 py-2"/>
 <div className="mt-2 grid gap-1">{matches.map(p => <button key={p} className="rounded-md px-3 py-2 text-left text-sm hover:bg-accent" onClick={() => {onSelect(p);onClose();}}>{p}</button>)}{!matches.length && <p className="p-3 text-sm text-muted-foreground">No matching pages.</p>}</div>
 </dialog>;
}
