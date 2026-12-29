# Architecture

Global architecture standard for Codevolio desktop applications.

## 1. Principles

- Use **Feature-Sliced Design (FSD)** on the frontend.
- Follow the **Single Responsibility Principle (SRP)**.
- Keep code simple, modular, and reusable.
- Separate UI, business logic, and infrastructure.
- Avoid duplicated code and unnecessary abstractions.
- Prefer composition over large monolithic components.

## 2. Frontend Structure

```text
src/
├── app/
│   ├── providers/
│   ├── layouts/
│   ├── router/
│   └── styles/
│
├── pages/
│   └── <page>/
│
├── widgets/
│   └── <widget>/
│
├── features/
│   └── <feature>/
│
├── entities/
│   └── <entity>/
│
├── shared/
│   ├── ui/
│   ├── lib/
│   ├── api/
│   ├── types/
│   └── config/
│
└── main.tsx
```

### FSD Layer Rules

- `app`: Application entry, providers, layouts, routing, and global styles.
- `pages`: Top-level screens or workspace views composed from widgets and features.
- `widgets`: Reusable composite UI sections (e.g., sidebar, toolbar, inspector, editor pane).
- `features`: User actions and workflows (e.g., create/edit, search, export, execute).
- `entities`: Core domain models, state/stores, and entity-specific UI.
- `shared`: Generic UI components, utilities, typed backend API/IPC wrappers, shared types, and configuration.

Dependencies must strictly follow the FSD hierarchy (`app` → `pages` → `widgets` → `features` → `entities` → `shared`). Lower layers must never depend on higher layers.

Each slice exposes its public API through `index.ts`. Do not import internal files from another slice directly.

## 3. Reusable Components

All shared UI components belong in `src/shared/ui/` (see `docs/design.md` for styling and token rules):

- Use Tailwind CSS and CSS custom properties for styling.
- Use shadcn-solid / Kobalte as the component foundation.
- Build custom reusable `App*` components on top of it.
- Feature, widget, and page code must use shared `App*` components rather than raw HTML controls or underlying library primitives.
- Centralize variants, styles, accessibility, and defaults.
- Keep components focused and composable.

## 4. Rust / Backend Structure

```text
src-tauri/src/
├── commands/
├── features/
│   └── <feature>/
├── infrastructure/
│   └── <adapter>/
├── shared/
├── lib.rs
└── main.rs
```

- `commands`: Tauri IPC command handlers (`#[tauri::command]`) and menu/event bindings.
- `features`: Domain business logic and workflows.
- `infrastructure`: External and OS integrations (filesystem, SQLite/storage, SSH/network, terminal, keychain, native dialogs).
- `shared`: Common types, error definitions, and utilities.

Keep Tauri IPC handlers thin. Handlers should validate/deserialize inputs, delegate to `features`, and map results/errors back to the frontend. Business logic belongs in `features`, not in `commands`.

## 5. Core Rules

1. Every module and component must have one clear responsibility.
2. Keep UI rendering separate from domain/business logic and IPC calls.
3. Reuse existing components, hooks/primitives, and utilities before creating new ones.
4. Avoid unnecessary service, repository, and abstraction layers—add complexity only when actually needed.
5. Keep interchangeable implementations (e.g., local vs. remote adapters, export formats, storage backends) behind a clean, common interface.
6. Define typed IPC boundaries between `src/shared/api/` and `src-tauri/src/commands/`, returning structured, user-friendly errors.
7. Persist local application data reliably according to the app's domain (e.g., workspace files, SQLite, or app config); store secrets and credentials exclusively in the OS keychain.
8. Never perform destructive, privileged, or side-effecting operations without explicit user intent or confirmation.
9. Isolate all platform-specific behavior (macOS, Windows, Linux) inside `infrastructure/`.
10. Cover core domain logic, parsers, and state transitions with automated unit tests where practical.
