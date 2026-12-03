# Next.js + Turborepo + FSD starter

A skeleton monorepo for frontend apps: **Next.js (App Router)** apps organized with **Feature-Sliced Design**, sharing one UI kit and one set of **design tokens** through **Turborepo** workspaces.

It contains structure and one worked example (a `todo` entity, add/toggle/delete actions, and a todo list page), not a product. Delete the example once your first real slice exists.

## Start a project

```bash
npx degit vaultia-app/vaultia-templates/src/frontend/nextjs-turbo-fsd my-app
cd my-app
npx degit vaultia-app/vaultia-templates/src/frontend/base-ui-react-kit packages/ui --force
bun install
cp apps/web/.env.example apps/web/.env.local
bun run dev
```

`packages/ui` is only a placeholder until the second `degit` fills it with the [Base UI React kit](https://github.com/vaultia-app/vaultia-templates/tree/main/src/frontend/base-ui-react-kit). It works with npm or pnpm too: change `packageManager` and the `workspace:*` protocol to match.

## Structure

```text
.
├── apps/
│   └── web/                      Next.js app (copy it for a second app, e.g. apps/admin)
│       ├── app/                  Next routing only: layouts, pages, and API routes re-exporting from src/
│       ├── pages/README.md       empty on purpose: keeps Next from reading src/pages as a router
│       ├── types/vaultia.d.ts    global types outside FSD: the Vaultia namespace (Vaultia.ContractError…)
│       └── src/                  Feature-Sliced Design
│           ├── app/              providers, global styles, layouts (compose widgets), api-routes (Route Handlers)
│           ├── pages/            one slice per screen: data loading + composition
│           ├── widgets/          large self-contained blocks (shell, todo-list)
│           ├── features/         user actions with business value (manage-todo)
│           ├── entities/         business objects: model, api, ui (todo)
│           └── shared/           api client, db queries, config, routes, lib; no business logic
├── packages/
│   ├── ui/                       @workspace/ui: UI kit + design tokens (DTCG → CSS variables)
│   ├── i18n/                     @packages/i18n: next-intl setup, locale detection, message CLI
│   ├── contracts/                @packages/contracts: transport-agnostic error contract + HTTP/Server Action adapters
│   └── tooling/                  development tool configs, one package per tool
│       ├── eslint-config/        @workspace/eslint-config: base, next (FSD + token rules, Prettier-compatible)
│       └── typescript-config/    @workspace/typescript-config: base, nextjs, react-library
├── turbo.json
└── package.json                  workspaces, root scripts
```

## How the pieces fit

**Routing vs. screens.** Next owns URLs, FSD owns code. A route file re-exports from `src/pages` (including `metadata` when static) or `src/app/api-routes`:

```tsx
// apps/web/app/(dashboard)/todos/page.tsx
export { TodosPage as default, metadata } from '@/pages/todos';
```

```ts
// apps/web/app/api/health/route.ts
export { getHealth as GET } from '@/app/api-routes';
```

App-level Next.js files such as `middleware.ts` (or `proxy.ts`), `instrumentation.ts`, `loading.tsx`, `error.tsx`, and `generateMetadata` stay in `apps/web/` / `apps/web/app/`. For heavy backend logic or many endpoints, prefer a separate `packages/*` or backend app in the monorepo rather than growing `src/app/api-routes`.

**Locale in the URL (optional).** URLs carry no locale (`/todos`); the locale comes from a cookie and the language picker. A public site that needs one URL per language (`/en-US/pricing`, for SEO) sets `localePrefix: 'always'` in `apps/web/src/shared/i18n/i18n.config.ts`, adds `proxy.ts`, and moves its routes under `app/[locale]/`: see "Locale in the URL" in `packages/i18n/README.md`.

**Layers.** A module imports only from layers below it:

```text
app → pages → widgets → features → entities → shared → @workspace/*
```

Slices in the same layer never import each other. Everything outside a slice goes through its `index.ts`.

**Design tokens.** Tokens live in `packages/ui/src/tokens/tokens.json` (W3C DTCG) in three tiers:

| Tier      | Example                                            | Who uses it                                             |
| --------- | -------------------------------------------------- | ------------------------------------------------------- |
| Primitive | `brand.600`, `neutral.200`                         | only semantic tokens                                    |
| Semantic  | `primary`, `muted-foreground`, `border`, `success` | components and apps, as Tailwind classes (`bg-primary`) |
| Theme     | `[data-theme='<name>']`, `.dark`                   | generated CSS in `packages/ui/src/styles/themes/`       |

Change a brand by editing tokens and running `bun run theme:build` in `packages/ui`, never by editing components. Apps never use hex colors or raw palette classes (`bg-blue-600`); the ESLint config rejects them. Move tokens to their own `packages/tokens` only when a second consumer appears (email templates, React Native, a server-side chart renderer).

**Packages.** `@workspace/ui` is a just-in-time package: it exports TypeScript source and Next compiles it (`transpilePackages`), so it has no build step. The `@workspace/ui` entries in `apps/web/tsconfig.json` `paths` let `tsc` resolve the kit's extensionless package exports; keep them when you add an app. Add a package only for code that two apps share or for tooling; product code stays in `apps/*/src`.

## Checks

```bash
bun run lint         # ESLint (Next + FSD public API + token rules) and the locale message check
bun run fsd:check    # Steiger: full Feature-Sliced Design rules (layers, slices, public APIs); fsd:fix in apps/web auto-fixes
bun run typecheck    # next typegen + tsc
bun run format       # Prettier: format every file
bun run test         # unit tests (bun test): packages and apps/web (*.test.ts next to the code)
bun run check        # lint + typecheck + theme:check + test (Turborepo) + prettier --check
bun run build
```

Rules for AI agents are in [`AGENTS.md`](AGENTS.md).
