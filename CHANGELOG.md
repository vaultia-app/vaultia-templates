# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.3.1] - 2026-12-16

### Added
- MIT `LICENSE` for the repository, and a copy in the Base UI React kit so the kit keeps it when copied into a project.
- `THIRD_PARTY_NOTICES.md` with the shadcn/ui MIT notice for the kit components adapted from it, and the licenses of the kit's package dependencies. The kit carries its own copy.

### Changed
- The Base UI React kit README says its components are adapted from shadcn/ui and points to the license and notices.
- CI workflows use `actions/checkout` v7, `actions/setup-node` v7, `actions/setup-python` v7, and `pnpm/action-setup` v6.

## [0.3.0] - 2026-12-10

### Added
- Electron + Turborepo + Feature-Sliced Design starter (`desktop/electron-turbo-fsd`), with a Clean Architecture main process, sandboxed preload, typed IPC, and example Home, Gallery, and Settings screens.
- Desktop React UI kit (`desktop/desktop-ui-react-kit`) extending Base UI with an Orca-inspired shell, activity bar, title bar, workspace tabs, resizable panels, and settings layout.
- Example command palette, focus mode, light/dark/system themes, and versioned workspace layout restoration.
- Python bootstrap script to compose the Electron starter with both UI kits.
- Optional manual cross-platform Electron build and packaging workflow.

### Changed
- Registry CI now validates the composed desktop example on Linux using typechecking and unit tests without downloading the Electron runtime binary. Full Electron builds and packaging are opt-in.
- Updated Recharts in the Base UI React kit to 3.11.3.

### Fixed
- Normalized manifest paths across operating systems and resolved workspace UI aliases in desktop TypeScript configurations.

## [0.2.0] - 2026-12-03

### Added
- Next.js + Turborepo + Feature-Sliced Design starter (`frontend/nextjs-turbo-fsd`) with a worked todo example, YAML-based i18n (English and Vietnamese) with locale routing, a shared contracts package for errors, results and HTTP problem details, shared ESLint and TypeScript configs, breadcrumbs, and number and text utilities with tests.
- Dependabot updates for GitHub Actions and the Base UI React kit.

### Changed
- Docs starter NFR template now includes NFR categories and an SLA table.
- Manual releases can be run by the repository owner on protected branches.
- CI runs on every branch, pins actions to commit SHAs, and uses read-only permissions.
- Template validation skips git-ignored files.
- Base UI React kit dependencies updated (React, React DOM, TypeScript, Recharts).

## [0.1.0] - 2026-11-28

### Added
- Product requirements documentation starter kit, including NFR categories and an SLA table.
- Base UI React kit with Tailwind CSS v4, design tokens, generated themes, and English and Vietnamese locales.
- Manifest validation and React kit typecheck and theme checks.
- Tag-driven release workflow with individual and combined template archives and SHA-256 checksums.

### Changed
- Base UI React kit uses the shadcn/ui Neutral palette.
