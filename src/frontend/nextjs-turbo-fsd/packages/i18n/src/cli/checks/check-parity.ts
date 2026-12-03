import { formatArguments, icuArguments } from '../icu-arguments';
import type { Problem } from '../problem';

function sameArguments(source: string, target: string): { expected: string; actual: string } | undefined {
  try {
    const expected = formatArguments(icuArguments(source));
    const actual = formatArguments(icuArguments(target));
    return expected === actual ? undefined : { expected, actual };
  } catch {
    return undefined; // Syntax errors are reported by checkSyntax.
  }
}

/** A translation has exactly the source locale's keys, each with the same arguments and tags. */
export function checkParity(
  fileOf: (id: string) => string,
  source: ReadonlyMap<string, string>,
  target: ReadonlyMap<string, string>
): Problem[] {
  const problems: Problem[] = [];

  for (const id of source.keys()) {
    if (!target.has(id)) problems.push({ file: fileOf(id), message: `missing key "${id}"` });
  }
  for (const [id, message] of target) {
    const sourceMessage = source.get(id);
    if (sourceMessage === undefined) {
      problems.push({ file: fileOf(id), message: `unknown key "${id}" (not in the source locale)` });
      continue;
    }
    const mismatch = sameArguments(sourceMessage, message);
    if (mismatch)
      problems.push({
        file: fileOf(id),
        message: `"${id}" uses arguments ${mismatch.actual}, expected ${mismatch.expected}`
      });
  }
  return problems;
}
