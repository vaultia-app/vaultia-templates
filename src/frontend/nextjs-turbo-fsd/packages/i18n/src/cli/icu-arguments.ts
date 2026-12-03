import { type MessageFormatElement, parse, TYPE } from '@formatjs/icu-messageformat-parser';

function collect(elements: readonly MessageFormatElement[], out: Set<string>): Set<string> {
  for (const element of elements) {
    switch (element.type) {
      case TYPE.argument:
      case TYPE.number:
      case TYPE.date:
      case TYPE.time:
        out.add(element.value);
        break;
      case TYPE.select:
      case TYPE.plural:
        out.add(element.value);
        for (const option of Object.values(element.options)) collect(option.value, out);
        break;
      case TYPE.tag:
        out.add(`<${element.value}>`);
        collect(element.children, out);
        break;
      default:
        break;
    }
  }
  return out;
}

/** Argument and tag names of an ICU message (`{count}` → `count`, `<link>` → `<link>`). Throws on invalid syntax. */
export function icuArguments(message: string): Set<string> {
  return collect(parse(message), new Set());
}

export function formatArguments(names: Iterable<string>): string {
  const sorted = [...names].sort();
  return sorted.length > 0 ? sorted.join(', ') : '(none)';
}
