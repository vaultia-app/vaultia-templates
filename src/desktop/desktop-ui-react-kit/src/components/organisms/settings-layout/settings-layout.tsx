import type { ReactNode } from 'react';
export function SettingsLayout({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mx-auto max-w-2xl space-y-6 px-6 py-8"><h1 className="text-xl font-semibold">{title}</h1>{children}</section>;
}
export function SettingsGroup({ title, children }: { title: string; children: ReactNode }) {
  return <section className="space-y-2"><h2 className="text-sm font-medium">{title}</h2><div className="divide-y rounded-lg border bg-card">{children}</div></section>;
}
export function SettingsRow({ label, description, children }: { label: string; description?: string; children: ReactNode }) {
  return <div className="flex min-h-11 flex-wrap items-center justify-between gap-3 px-4 py-3"><div className="min-w-0"><div className="text-sm font-medium">{label}</div>{description && <p className="text-xs text-muted-foreground">{description}</p>}</div>{children}</div>;
}
