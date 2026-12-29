# Changelog

All notable changes to `dbvolio` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> **Note:** `CHANGELOG.md` must be updated before merging into `main`.

## [Unreleased]

## [0.4.6] - 2026-12-29
### Added
- Added architecture and design documentation standards.

### Changed
- Updated application icons and redesigned the settings view layout.
- Migrated UI components and app header to Tailwind utility classes.

## [0.4.5] - 2026-12-28
### Added
- Added `CHANGELOG.md` with initial feature history and pre-merge update policy.

## [0.4.4] - 2026-12-28
### Added
- **Project workspace**: Open folders or single `.dbml` files, recent projects list, file explorer, multi-tab editor with dirty-state tracking, diagram root entry-point selector, and Go to File quick pick (`⌘/Ctrl+P`).
- **DBML editing**: Monaco editor with DBML syntax highlighting, live debounced parsing, inline diagnostics, status bar metrics, configurable editor preferences, and reveal-in-editor from diagram selection.
- **ER diagram**: Interactive canvas with table nodes, relationship edges, zoom/fit/search, draggable nodes persisted per entry file (`.dbvolio/layout.json`), auto-layout presets, and configurable diagram options.
- **Schema inspector (Properties panel)**: Browse tables, columns, keys, indexes, enums, and relationships, plus create/edit table and column metadata written back to `.dbml` files.
- **Export**: Export schemas to Postgres SQL (`schema.sql`) and diagram snapshots to SVG, PNG, or PDF.
- **Settings & shortcuts**: Light/dark themes, customizable VS Code-style keyboard shortcuts, and native application menu integration.
