import { isTree, type Tree, walk } from '../message-tree';
import type { Problem } from '../problem';

const KEY_PATTERN = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/;

/** Keys are snake_case; values are strings or nested maps. */
export function checkStructure(file: string, tree: Tree): Problem[] {
  const problems: Problem[] = [];
  walk(tree, (id, key, value) => {
    if (!KEY_PATTERN.test(key)) problems.push({ file, message: `key "${id}" is not snake_case` });
    if (typeof value !== 'string' && !isTree(value)) {
      problems.push({ file, message: `"${id}" must be a string or a map, got ${JSON.stringify(value)}` });
    }
  });
  return problems;
}
