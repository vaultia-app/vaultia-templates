/**
 * Rounds to `decimals` places without binary floating-point drift: roundTo(1.005, 2) → 1.01, not 1.
 * For display use the locale formatter (next-intl `format.number`); this is for calculations.
 */
export function roundTo(value: number, decimals = 0): number {
  return Number(`${Math.round(Number(`${value}e${decimals}`))}e-${decimals}`);
}
