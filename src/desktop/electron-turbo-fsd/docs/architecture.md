# Architecture

Main owns native operations and durable business records. The starter has no business database; the sample layout is disposable UI state, validated and stored in renderer localStorage. Product settings requiring durability belong behind typed IPC. Never store credentials in layout state.

Renderer follows FSD and composes the controlled desktop kit. Base UI owns tokens. The kit is copied into each project, not a runtime service.

Orca's MIT-licensed style guide is a visual reference, not copied code: https://github.com/stablyai/orca/blob/main/docs/STYLEGUIDE.md . Adopt quiet chrome, compact rows, pill tabs and hairline panel seams. Do not include agent or terminal product features in the starter.

Native title controls are the compatibility baseline; custom frameless controls need platform-specific validation before enabling. The title bar component is available for that future integration.

The example uses a single-instance lock, native application menus, denied web permissions by default and startup/renderer failure logging. It intentionally does not include auto-update, a database, signing credentials or product-specific features. The registry automatically typechecks and tests a composed example on Linux. Cross-platform builds and packaging are opt-in via the manual Desktop example workflow. Visual review remains manual.
