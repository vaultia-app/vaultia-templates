import { icuArguments } from '../icu-arguments';
import type { Problem } from '../problem';

/** Every message is valid ICU MessageFormat. */
export function checkSyntax(file: string, messages: ReadonlyMap<string, string>): Problem[] {
  const problems: Problem[] = [];
  for (const [id, message] of messages) {
    try {
      icuArguments(message);
    } catch (error) {
      problems.push({ file, message: `"${id}" is not valid ICU MessageFormat (${(error as Error).message})` });
    }
  }
  return problems;
}
