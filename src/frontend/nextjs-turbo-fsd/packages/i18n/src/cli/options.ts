import path from 'node:path';

export type Command = 'build' | 'check' | 'watch';

export interface CliOptions {
  command: Command;
  configFile: string;
  localesDir: string;
  outDir: string;
}

const COMMANDS: readonly Command[] = ['build', 'check', 'watch'];
const DEFAULT_CONFIG = 'src/shared/i18n/i18n.config.ts';
const DEFAULT_LOCALES = 'src/shared/locales';

export const USAGE = `Usage: i18n-messages <build|check|watch> [--config <file>] [--locales <dir>] [--out <dir>]

  build   validate <locales>/<locale>/<namespace>.yaml, then write the generated modules
  check   validate only (CI, lint)
  watch   build, then rebuild on every change (dev)

  --config    app i18n config (default: ${DEFAULT_CONFIG})
  --locales   folder with one sub-folder per locale (default: ${DEFAULT_LOCALES})
  --out       output folder (default: <config dir>/generated)`;

function flag(args: readonly string[], name: string): string | undefined {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

/** Parses argv; paths are resolved against the current directory (the app root). */
export function parseOptions(args: readonly string[], cwd: string): CliOptions {
  const command = args[0] as Command;
  if (!COMMANDS.includes(command)) throw new Error(USAGE);

  const configFile = path.resolve(cwd, flag(args, '--config') ?? DEFAULT_CONFIG);
  const configDir = path.dirname(configFile);

  return {
    command,
    configFile,
    localesDir: path.resolve(cwd, flag(args, '--locales') ?? DEFAULT_LOCALES),
    outDir: path.resolve(cwd, flag(args, '--out') ?? path.join(configDir, 'generated'))
  };
}
