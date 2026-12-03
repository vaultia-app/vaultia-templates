// ESLint config for Next.js apps organized with Feature-Sliced Design.
// Full FSD rules (layer direction, cross-imports between slices) are checked by Steiger;
// these rules give fast feedback in the editor for the most common mistakes.
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import { defineConfig, globalIgnores } from 'eslint/config';

const RAW_COLOR =
  '#[0-9a-fA-F]{3,8}\\b|\\b(bg|text|border|ring|fill|stroke|from|to|via)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]{2,3}\\b';

// Locale-aware navigation: keeps the locale prefix when the app's i18n config puts it in the URL.
const NAVIGATION_PATHS = [
  { name: 'next/link', message: "Use Link from '@packages/i18n/navigation'." },
  {
    name: 'next/navigation',
    importNames: ['redirect', 'permanentRedirect', 'usePathname', 'useRouter'],
    message: "Use the locale-aware version from '@packages/i18n/navigation'."
  }
];

// The state library stays behind store adapters (`*-store.ts(x)` files), so it can be swapped in one place.
const STATE_LIBRARY_PATH = {
  name: 'zustand',
  message: "Use the store's hooks from the slice's public API; only *-store.ts(x) files import the state library."
};
const STORE_ADAPTERS = ['src/**/*-store.{ts,tsx}'];

// Slices are used only through their public API (index.ts).
const PUBLIC_API_PATTERNS = [
  {
    group: ['@/pages/*/*', '@/widgets/*/*', '@/features/*/*', '@/entities/*/*', '@/shared/*/*'],
    message: 'Import through the public API (index.ts), for example @/entities/todo or @/shared/api.'
  }
];

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
  {
    files: ['app/**/*.{ts,tsx}', 'src/**/*.{ts,tsx}'],
    rules: {
      // Public APIs only, locale-aware navigation, and no state library outside store adapters.
      'no-restricted-imports': [
        'error',
        { paths: [...NAVIGATION_PATHS, STATE_LIBRARY_PATH], patterns: PUBLIC_API_PATTERNS }
      ],
      // Design tokens only: no hex colors or raw Tailwind palette classes.
      'no-restricted-syntax': [
        'error',
        {
          selector: `JSXAttribute[name.name='className'] Literal[value=/${RAW_COLOR}/]`,
          message: 'Use semantic token classes (bg-primary, text-muted-foreground, border-border…), not raw colors.'
        }
      ]
    }
  },
  {
    files: STORE_ADAPTERS,
    rules: {
      'no-restricted-imports': ['error', { paths: NAVIGATION_PATHS, patterns: PUBLIC_API_PATTERNS }]
    }
  },
  // Last: turns off rules that conflict with Prettier.
  prettier
]);
