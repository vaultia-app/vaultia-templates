export type Tree = { [key: string]: unknown };

export function isTree(value: unknown): value is Tree {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Visits every entry depth-first with its dotted id (`todos.form.submit`). */
export function walk(tree: Tree, visit: (id: string, key: string, value: unknown) => void, prefix = ''): void {
  for (const [key, value] of Object.entries(tree)) {
    const id = prefix ? `${prefix}.${key}` : key;
    visit(id, key, value);
    if (isTree(value)) walk(value, visit, id);
  }
}

/** Dotted id → message, for string leaves only. */
export function flatten(tree: Tree): Map<string, string> {
  const flat = new Map<string, string>();
  walk(tree, (id, _key, value) => {
    if (typeof value === 'string') flat.set(id, value);
  });
  return flat;
}
