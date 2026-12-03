import { readFileSync } from 'node:fs';
import { parseDocument } from 'yaml';

import { isTree, type Tree } from './message-tree';
import type { Problem } from './problem';

/** Parses a YAML file whose top level is a map. Rejects syntax errors and duplicate keys. */
export function readYamlMap(file: string, problems: Problem[]): Tree | undefined {
  const document = parseDocument(readFileSync(file, 'utf8'), { uniqueKeys: true, prettyErrors: true });
  if (document.errors.length > 0) {
    for (const error of document.errors) problems.push({ file, message: error.message });
    return undefined;
  }

  const value: unknown = document.toJS();
  if (!isTree(value)) {
    problems.push({ file, message: 'the top level must be a map of keys' });
    return undefined;
  }
  return value;
}
