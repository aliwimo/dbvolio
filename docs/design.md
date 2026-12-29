# Design

Global UI and design standard for Codevolio desktop applications.

## 1. UI Technology Rules

Use these consistently across the entire application:

- **SolidJS** as the UI framework (do not introduce React or React-only UI packages such as React `shadcn/ui`).
- **Tailwind CSS** (v4) for all styling.
- **CSS custom properties** (variables) for all theme tokens.
- **shadcn-solid / Kobalte** (`@kobalte/core`) as the accessible component foundation.
- **lucide-solid** for iconography.
- **Custom reusable components** built on top of that foundation.

### Component Usage

Place all shared UI components in `src/shared/ui/`. They should wrap, extend, or compose the shadcn-solid / Kobalte primitives using `clsx`, `tailwind-merge`, and `class-variance-authority` (`cva`) for variants.

Examples:
- `AppButton` built on the button primitive.
- `AppInput` built on the input primitive.
- `AppDialog` and `AppDrawer` built on the dialog primitive.
- `AppSelect`, `AppTabs`, `AppBadge`, `AppStatusBadge`, `AppCard`, `AppDropdownMenu`, `AppToast`, and `AppTable` built on their matching foundations.

Feature, widget, and page code must use these shared `App*` components. Do not use raw `<button>`, `<input>`, `<select>`, or underlying library primitives directly in feature code. If a needed component does not exist, add it to `src/shared/ui/` first and export it from `src/shared/ui/index.ts`.

Do not create wrappers that add no value; the purpose is to centralize styling, variants, defaults, accessibility, and future changes.

## 2. Theme

Manage all theme values in the global stylesheet (e.g., `src/app/styles/globals.css`) using CSS custom properties mapped into Tailwind via `@theme inline` and `.dark`.

Define semantic tokens for:
- **Surfaces**: `background`, `foreground`, `sidebar`, `sidebar-foreground`, `sidebar-border`, `card`, `card-foreground`, `popover`, `popover-foreground`
- **Brand & Actions**: `primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `muted`, `muted-foreground`, `accent`, `accent-foreground`
- **Controls**: `border`, `input`, `ring`
- **Semantic Status**: `destructive`, `success`, `warning`, `info` (each with a matching `*-foreground` token)
- **Shape & Typography**: `--radius` scale (`sm`, `md`, `lg`, `xl`), `--font-sans`, and `--font-mono`

App-specific surface tokens (such as `--terminal` or `--canvas`) may be added in the same global stylesheet when needed, always with both light and dark values.

Example:

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-border: var(--border);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
}

:root {
  color-scheme: light;
  --radius: 0.75rem;
  --background: ...;
  --foreground: ...;
  --primary: ...;
  --primary-foreground: ...;
  --border: ...;
  --muted: ...;
  --muted-foreground: ...;
}

.dark {
  color-scheme: dark;
  --background: ...;
  --foreground: ...;
  --primary: ...;
  --primary-foreground: ...;
  --border: ...;
  --muted: ...;
  --muted-foreground: ...;
}
```

Use semantic Tailwind classes (e.g., `bg-background`, `text-muted-foreground`, `border-border`) in components. Never hardcode raw hex, rgb, or hsl colors in feature components. Changing the theme should only require updating the CSS variables.

## 3. Visual Style

- Clean, native-feeling developer-tool aesthetic.
- Neutral surfaces with restrained accent colors.
- Compact spacing and crisp, readable typography (`Inter` / system sans for UI, `JetBrains Mono` / system monospace for code).
- Thin borders and minimal shadows.
- Subtle, purposeful animation only.
- Monospace font for code, schemas, queries, commands, file paths, logs, and terminal output.
- Status indicators must pair a label and/or icon with color; never rely on color alone.

Avoid oversized cards, decorative graphics, and unnecessary whitespace.

## 4. Interaction Rules

- Use dialogs or drawers for focused create/edit forms, settings, and confirmations.
- Use dropdown menus or context menus for secondary actions.
- Use tabs for related views within a workspace, item, or panel.
- Use tables or compact lists for dense information.
- Always handle and display loading, empty, success, and error states.
- Disable actions that are unavailable in the current context, and explain why (e.g., tooltip or helper text).
- Require confirmation for destructive operations.
- Provide live progress or streaming feedback for long-running operations, and allow cancellation when supported.
- Keep the active context (selected workspace, file, document, schema, or target) and current operation state clearly visible.
- Maintain full keyboard navigation, sensible shortcuts, and visible focus rings.

## 5. Consistency Rules

- Use shared `src/shared/ui/` components everywhere.
- Keep spacing, typography, borders, and border radius consistent across all screens.
- Use semantic theme tokens, not component-specific color values.
- Do not introduce a second styling system.
- Do not write one-off screen CSS when shared Tailwind utilities or a shared UI component can solve it.
- Keep feature-specific components inside their feature slice; reusable primitives belong in `src/shared/ui/`.

## 6. Acceptance Criteria

- Light and dark themes work cleanly across every screen, dialog, and editor surface.
- Theme colors are controlled exclusively by global CSS variables.
- All feature screens use the shared custom UI components from `src/shared/ui/`.
- Shared components are built on a SolidJS-compatible foundation (shadcn-solid / Kobalte).
- No React-only UI packages or components are introduced.
- Visual patterns, spacing, and interactions are consistent across all views and modes.
- The active context and status of ongoing operations are always clear to the user.
