// ESLint config for non-Next packages (libraries, tooling).
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['**/node_modules/**', '**/dist/**', '**/.turbo/**']),
  js.configs.recommended,
  tseslint.configs.recommended,
  // Last: turns off rules that conflict with Prettier.
  prettier
]);
