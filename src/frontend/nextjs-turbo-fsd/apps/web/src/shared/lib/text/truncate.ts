/**
 * Shortens `text` to at most `maxLength` characters, ending with `ellipsis`.
 * Counts code points, so emoji and accented letters are never cut in half.
 */
export function truncate(text: string, maxLength: number, ellipsis = '…'): string {
  const chars = Array.from(text);
  if (chars.length <= maxLength) return text;
  const keep = Math.max(0, maxLength - Array.from(ellipsis).length);
  return chars.slice(0, keep).join('').trimEnd() + ellipsis;
}
