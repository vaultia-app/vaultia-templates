import { z } from 'zod';
export const pages = ['Home', 'Gallery', 'Settings'] as const;
export type Page = typeof pages[number];
const layoutSchema = z.object({ version: z.literal(1), page: z.enum(pages), sidebar: z.boolean(), inspector: z.boolean(), left: z.number().finite().min(160).max(360), right: z.number().finite().min(180).max(360), theme: z.enum(['light','dark','system']), tabs: z.array(z.enum(pages)).max(3) });
export type Layout = z.infer<typeof layoutSchema>;
export const initialLayout: Layout = { version: 1, page: 'Home', sidebar: true, inspector: false, left: 208, right: 224, theme: 'system', tabs: ['Home'] };
export function parseLayout(raw: string | null): Layout {
  try { const result = layoutSchema.safeParse(JSON.parse(raw ?? 'null')); if (!result.success) return initialLayout; const value = result.data; return { ...value, tabs: [...new Set<Page>(['Home', ...value.tabs, value.page])] }; } catch { return initialLayout; }
}
export function readLayout(): Layout { try { return parseLayout(localStorage.getItem('vaultia.desktop.layout')); } catch { return initialLayout; } }
export function saveLayout(layout: Layout) { try { localStorage.setItem('vaultia.desktop.layout', JSON.stringify(layout)); } catch { /* Layout is optional; keep the current session usable. */ } }
