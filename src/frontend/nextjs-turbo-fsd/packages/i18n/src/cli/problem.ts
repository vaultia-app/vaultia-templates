import path from 'node:path';

/** One validation failure, tied to the file a translator must fix. */
export interface Problem {
  file: string;
  message: string;
}

export function reportProblems(problems: readonly Problem[], cwd = process.cwd()): void {
  console.error(`✖ Locale messages have ${problems.length} problem(s):`);
  for (const { file, message } of problems) console.error(`  ${path.relative(cwd, file)}: ${message}`);
}
