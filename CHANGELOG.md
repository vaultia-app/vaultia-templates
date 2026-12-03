# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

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
