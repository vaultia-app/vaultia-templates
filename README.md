# Vaultia Templates

Starter kits and code templates used by [Vaultia Skills](https://github.com/vaultia-app/vaultia-skills) (and available for standalone use).

## Templates

| Template | Used by | What it includes |
|---|---|---|
| [`requirements/docs-starter`](src/requirements/docs-starter) | `product-requirements` | Standard `docs/` structure for product requirements: overview, business model, requirements, per-feature specs, and working notes |
| [`frontend/base-ui-react-kit`](src/frontend/base-ui-react-kit) | `ui-ux-design` | React UI kit (~60 Base UI + Tailwind v4 + `cva` components), DTCG design tokens with themes, and English/Vietnamese locales |
| [`frontend/nextjs-turbo-fsd`](src/frontend/nextjs-turbo-fsd) | Standalone / upcoming | Next.js App Router + Turborepo + Feature-Sliced Design monorepo skeleton with shared ESLint, TypeScript, and Steiger configs | 
| [`desktop/electron-turbo-fsd`](src/desktop/electron-turbo-fsd) | Standalone / experimental | Electron Vite, Clean Architecture, FSD and pnpm/Turbo starter |
| [`desktop/desktop-ui-react-kit`](src/desktop/desktop-ui-react-kit) | Standalone / experimental | Desktop shell components extending the Base UI kit |

All templates live under `src/` and are indexed in [`manifest.json`](manifest.json).

## Using a template

When using [Vaultia Skills](https://github.com/vaultia-app/vaultia-skills), skills pull the templates they need automatically.

To copy a template into your own project directly:

```bash
npx degit vaultia-app/vaultia-templates/src/frontend/nextjs-turbo-fsd my-app
```

For a composed Electron example, run `python3 scripts/create-desktop.py ../my-desktop-app` from a checkout of this registry.

See each template's own `README.md` for setup and conventions.

## Adding or updating a template

1. Create a lowercase `kebab-case` folder under `src/<area>/<name>/` (in English).
2. Register it in [`manifest.json`](manifest.json) with `description`, `used_by`, and its `files` list.
3. Validate before opening a pull request:
   ```bash
   python3 scripts/validate.py
   ```

> [!NOTE]
> Skills fetch templates live from `main`, so avoid renaming or removing existing template IDs or paths referenced by skills. Publish breaking changes under a new template ID (e.g. `requirements/docs-starter-v2`).

## License

MIT, see [`LICENSE`](LICENSE). Some templates contain code adapted from third-party projects; their notices are in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md). The Base UI React kit carries its own copy of both files, so a copied kit keeps them.
