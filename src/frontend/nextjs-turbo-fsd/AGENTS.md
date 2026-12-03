# Agent Instructions

Rules for any AI agent working in this monorepo. The UI kit has its own rules in `packages/ui/AGENTS.md`; read them before touching `packages/ui`.

## Where code goes

| Code                                                                                                                                   | Place                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| URL, layout, `loading.tsx`, `error.tsx`, `route.ts`                                                                                    | `apps/<app>/app/` (route files re-export from `src/pages` or `src/app/api-routes`)                                                                                                                                                     |
| `middleware.ts`, `instrumentation.ts`                                                                                                  | `apps/<app>/` (at app root, alongside `app/` and `pages/`)                                                                                                                                                                             |
| Providers, global CSS, Route Handler logic                                                                                             | `src/app/` (`entrypoint/`, `styles/`, `api-routes/`)                                                                                                                                                                                   |
| A screen: load data, compose widgets                                                                                                   | `src/pages/<screen>/`                                                                                                                                                                                                                  |
| A block reused across screens (shell, table, form section)                                                                             | `src/widgets/<name>/`                                                                                                                                                                                                                  |
| A user action (add todo, toggle todo, sign in), incl. its Server Action                                                                | `src/features/<verb-noun>/`                                                                                                                                                                                                            |
| A business object: types, rules, data access, small UI                                                                                 | `src/entities/<noun>/`                                                                                                                                                                                                                 |
| HTTP client, DB queries (+ cache/revalidation), env, routes, formatters                                                                | `src/shared/<segment>/` (`api/`, `db/`, `config/`, `lib/`)                                                                                                                                                                             |
| Error contract (`ContractError`, codes, `AppError`, `Result`) and its transport adapters (HTTP Problem Details, Server Action results) | `packages/contracts` (`core/` is transport-agnostic; add a new transport as a new adapter folder); use it through `@/shared/api` (`http`, `runAction`, `createError`, `fail`) and translate with `useErrorMessage` from `@/shared/lib` |
| UI strings (YAML, one folder per locale) and the app's locale list                                                                     | `src/shared/locales/<locale>/<namespace>.yaml` and `src/shared/i18n/i18n.config.ts`; all i18n logic lives in `packages/i18n` (guide: `packages/i18n/README.md`)                                                                        |
| Generic UI component, design token                                                                                                     | `packages/ui`                                                                                                                                                                                                                          |
| Code shared by two or more apps                                                                                                        | a new `packages/<name>`                                                                                                                                                                                                                |
| ESLint and TypeScript configuration                                                                                                    | `packages/tooling/eslint-config`, `packages/tooling/typescript-config` (one package per tool under `packages/tooling/`); Prettier config in the root `prettier.config.mjs`                                                             |

When unsure, place code in the highest layer that uses it (usually `pages`) and move it down only when a second consumer appears.

## Rules

- **Import direction:** `app → pages → widgets → features → entities → shared → @workspace/*`. Never import upward; never import another slice of the same layer. For entity-to-entity references, use the FSD `@x` notation.
- **Public API:** every slice and every `shared` segment has an `index.ts`. Import only through it (`@/entities/todo`, not `@/entities/todo/ui/...`). Inside a slice, use relative imports.
- **Segments:** `ui/`, `model/` (types, schemas, state, rules), `api/` (data access, Server Actions), `lib/` (helpers), `config/`. Name by purpose, never `components/`, `hooks/`, `utils/`.
- **Server first:** components are Server Components by default. Put `'use client'` only on the leaf that needs it. Server Actions (`'use server'`) live in the `api/` segment of the feature that owns the action.
- **UI kit:** import components from `@workspace/ui` in any layer. Do not wrap or copy kit components into `shared/ui`; `shared/ui` holds app-only pieces (logo, app link). Generic improvements go into `packages/ui`.
- **Design tokens:** style only with semantic classes (`bg-primary`, `text-muted-foreground`, `border-border`, `bg-success-accent`). No hex, `rgb()`, or raw palette classes (`bg-blue-600`). A missing color is a new semantic token in `packages/ui/src/tokens/tokens.json`, then `bun run theme:build`.
- **URLs:** build them with `routes` from `@/shared/config`, never as string literals.
- **Text:** no hard-coded copy inside `packages/ui`; app copy lives in the app.
- **Naming:** files and folders `kebab-case`, components `PascalCase`, features `verb-noun`, entities singular nouns.

## After any change

```bash
bun run check
```

It runs ESLint, Steiger, `tsc`, the token check, and package tests through Turborepo, then `prettier --check`. Run `bun run format` to fix formatting; ESLint does not check it. Fix every error; do not disable a rule to pass.
