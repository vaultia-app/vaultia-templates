import { useRef } from 'react';
export interface SplitPanelProps { label: string; value: number; min: number; max: number; onChange(value: number): void; reverse?: boolean }
export function SplitPanel({ label, value, min, max, onChange, reverse = false }: SplitPanelProps) {
  const drag = useRef<{ x: number; width: number } | null>(null);
  const clamp = (n: number) => Math.max(min, Math.min(max, Math.round(n)));
  const direction = reverse ? -1 : 1;
  return <div data-slot="resize-handle" role="separator" aria-label={label} aria-orientation="vertical" aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} tabIndex={0}
    className="relative z-10 -mx-1 w-2 shrink-0 cursor-col-resize touch-none focus-visible:bg-ring/40 hover:bg-accent"
    onPointerDown={e => { if (e.button !== 0) return; drag.current = { x: e.clientX, width: value }; e.currentTarget.setPointerCapture(e.pointerId); }}
    onPointerMove={e => { if (drag.current) onChange(clamp(drag.current.width + direction * (e.clientX - drag.current.x))); }}
    onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}
    onKeyDown={e => { const step = e.shiftKey ? 32 : 8; const next = e.key === 'ArrowLeft' ? value - direction * step : e.key === 'ArrowRight' ? value + direction * step : e.key === 'Home' ? min : e.key === 'End' ? max : null; if (next !== null) { e.preventDefault(); onChange(clamp(next)); } }}/>;
}
