import { listNamespaces, namespaceFile } from './locale-files';
import type { Tree } from './message-tree';
import type { Problem } from './problem';
import { readYamlMap } from './read-yaml';

/** One locale's message tree: `{ [namespace]: <content of namespace.yaml> }`. */
export function readLocale(localesDir: string, locale: string, problems: Problem[]): Tree {
  const tree: Tree = {};
  for (const namespace of listNamespaces(localesDir, locale)) {
    const content = readYamlMap(namespaceFile(localesDir, locale, namespace), problems);
    if (content) tree[namespace] = content;
  }
  return tree;
}
