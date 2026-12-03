import path from 'node:path';

const PACKAGE_NAME = '@packages/i18n';

function header(source: string): string {
  return `// Generated from ${source} by i18n-messages. Do not edit.\n`;
}

function importPath(fromDir: string, file: string): string {
  const relative = path
    .relative(fromDir, file)
    .replace(/\\/g, '/')
    .replace(/\.tsx?$/, '');
  return relative.startsWith('.') ? relative : `./${relative}`;
}

/** The source locale keeps literal values so next-intl can type ICU arguments. */
export function renderSourceModule(source: string, tree: unknown): string {
  return `${header(source)}\nconst messages = ${JSON.stringify(tree, null, 2)} as const;\n\nexport default messages;\n`;
}

/** Other locales must match the source locale's shape (checked by tsc as well as by the CLI). */
export function renderLocaleModule(source: string, tree: unknown, sourceLocale: string): string {
  return [
    header(source),
    `import type { WidenMessages } from '${PACKAGE_NAME}';\n`,
    `import type sourceMessages from './${sourceLocale}';\n`,
    `\nconst messages = ${JSON.stringify(tree, null, 2)} as const satisfies WidenMessages<typeof sourceMessages>;\n`,
    `\nexport default messages;\n`
  ].join('');
}

/** Augments next-intl so useLocale() returns the app's locales and t() accepts only existing keys. */
export function renderTypes(outDir: string, configFile: string, sourceLocale: string): string {
  return [
    header(path.basename(configFile)),
    `import type config from '${importPath(outDir, configFile)}';\n`,
    `import type messages from './${sourceLocale}';\n\n`,
    `declare module 'next-intl' {\n`,
    `  interface AppConfig {\n`,
    `    Locale: (typeof config.locales)[number];\n`,
    `    Messages: typeof messages;\n`,
    `  }\n`,
    `}\n`
  ].join('');
}
