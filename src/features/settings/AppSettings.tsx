import { getVersion } from "@tauri-apps/api/app";
import { openUrl } from "@tauri-apps/plugin-opener";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Moon,
  RotateCcw,
  Search,
  Sun,
} from "lucide-solid";
import { createSignal, For, onCleanup, onMount, Show } from "solid-js";
import {
  useDiagramViewStore,
  type DiagramViewOptions,
} from "../diagram/diagram-view-store";
import {
  EDITOR_FONT_FAMILY_OPTIONS,
  type EditorFontFamily,
} from "../editor/editor-settings";
import { useKeymapStore } from "../keymap/keymap-store";
import { RecentProjectsList } from "../projects/RecentProjectsList";
import { useUiStore, type PanelId } from "../../shared/stores/ui-store";
import {
  Button,
  Input,
  SettingRow,
  SettingSection,
  SettingSectionAction,
} from "../../shared/ui";
import { useAppSettingsStore } from "./app-settings-store";
import { KeyboardShortcutsSection } from "./KeyboardShortcutsSection";

const SETTINGS_SECTIONS = [
  {
    id: "settings-appearance",
    title: "Appearance",
    keywords: "theme light dark",
  },
  {
    id: "settings-workspace",
    title: "Workspace",
    keywords: "panels explorer editor diagram properties visibility",
  },
  {
    id: "settings-editor",
    title: "Editor",
    keywords:
      "font family size line height tab spaces word wrap numbers folding bracket autocompletion",
  },
  {
    id: "settings-diagram",
    title: "Diagram",
    keywords: "grid edge labels dim search snap controls zoom canvas",
  },
  {
    id: "settings-recent",
    title: "Recent Projects",
    keywords: "recent projects files folders history",
  },
  {
    id: "settings-shortcuts",
    title: "Keyboard Shortcuts",
    keywords: "hotkey keybind shortcut keymap",
  },
  {
    id: "settings-about",
    title: "About DBVolio",
    keywords: "version github reset preferences",
  },
  {
    id: "settings-feedback",
    title: "Feedback",
    keywords: "email support bug feature hello@codevolio.com",
  },
] as const;

const PANEL_ITEMS: { id: PanelId; label: string; description: string }[] = [
  {
    id: "explorer",
    label: "File explorer",
    description: "Show the project file tree sidebar on the left.",
  },
  {
    id: "editor",
    label: "Editor",
    description: "Show the DBML code editor pane.",
  },
  {
    id: "diagram",
    label: "Diagram",
    description: "Show the interactive schema diagram canvas.",
  },
  {
    id: "inspector",
    label: "Properties",
    description: "Show the schema inspector sidebar on the right.",
  },
];

const DIAGRAM_TOGGLES: {
  key: keyof DiagramViewOptions;
  label: string;
  description: string;
}[] = [
  {
    key: "showGrid",
    label: "Show grid",
    description: "Display a background dot grid on the diagram canvas.",
  },
  {
    key: "showEdgeLabels",
    label: "Relation labels on edges",
    description: "Show cardinality and relationship labels along connectors.",
  },
  {
    key: "emphasizeRelated",
    label: "Dim unrelated tables on selection",
    description: "Highlight connected tables when a table is selected.",
  },
  {
    key: "hideUnmatchedSearch",
    label: "Hide tables that do not match search",
    description: "Filter out non-matching tables while searching the diagram.",
  },
  {
    key: "snapToGrid",
    label: "Snap nodes to grid",
    description: "Align dragged table nodes to the canvas grid.",
  },
  {
    key: "showControls",
    label: "Show canvas zoom controls",
    description: "Display floating zoom and fit controls on the diagram.",
  },
];

function SettingToggleButton(props: {
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <Button
      variant={props.enabled ? "default" : "outline"}
      size="sm"
      class="rounded-full px-3"
      onClick={props.onToggle}
    >
      {props.enabled ? "Enabled" : "Disabled"}
    </Button>
  );
}

export function AppSettings() {
  const closeSettings = useUiStore.getState().closeSettings;
  const theme = () => useUiStore((s) => s.theme);
  const setTheme = useUiStore.getState().setTheme;
  const panels = () => useUiStore((s) => s.panels);
  const togglePanel = useUiStore.getState().togglePanel;

  const editor = () => useAppSettingsStore((s) => s);
  const patchEditor = useAppSettingsStore.getState().patchEditorSettings;
  const resetEditorSettings =
    useAppSettingsStore.getState().resetEditorSettings;

  const diagramView = () => useDiagramViewStore((s) => s);
  const toggleDiagramOption = useDiagramViewStore.getState().toggleOption;
  const resetAllOverrides = useKeymapStore.getState().resetAllOverrides;

  const [settingsSearch, setSettingsSearch] = createSignal("");
  const [appVersion, setAppVersion] = createSignal("0.4.5");
  const [copiedEmail, setCopiedEmail] = createSignal(false);

  const matchesSection = (id: string) => {
    const q = settingsSearch().trim().toLowerCase();
    if (!q) return true;
    const sec = SETTINGS_SECTIONS.find((s) => s.id === id);
    if (!sec) return true;
    return (
      sec.title.toLowerCase().includes(q) ||
      sec.keywords.toLowerCase().includes(q)
    );
  };

  const visibleSections = () =>
    SETTINGS_SECTIONS.filter((s) => matchesSection(s.id));

  onMount(() => {
    void getVersion()
      .then((v) => setAppVersion(v))
      .catch(() => {
        /* fallback when running outside Tauri */
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (useKeymapStore.getState().recordingCommandId) return;
      closeSettings();
    };
    window.addEventListener("keydown", onKeyDown);
    onCleanup(() => window.removeEventListener("keydown", onKeyDown));
  });

  const handleResetPreferences = () => {
    setTheme("light");
    resetEditorSettings();
    resetAllOverrides();
  };

  return (
    <main
      class="flex-1 min-h-0 overflow-y-auto bg-(--bg-app) px-6 py-6"
      aria-label="Settings"
    >
      <div class="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 md:flex-row">
        {/* Left Section Nav + Search */}
        <aside class="w-full shrink-0 space-y-3 md:sticky md:top-0 md:w-48">
          <div class="relative">
            <Search
              size={13}
              class="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-(--text-muted)"
            />
            <Input
              value={settingsSearch()}
              onInput={(e) => setSettingsSearch(e.currentTarget.value)}
              placeholder="Search settings…"
              class="h-8 w-full pl-8 text-xs"
            />
          </div>
          <nav
            class="flex gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0"
            aria-label="Settings sections"
          >
            <For each={visibleSections()}>
              {(sec) => (
                <button
                  type="button"
                  class="whitespace-nowrap rounded-md px-2.5 py-1.5 text-left text-xs text-(--text-muted) transition-colors hover:bg-(--bg-subtle) hover:text-(--text)"
                  onClick={() => {
                    document
                      .getElementById(sec.id)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  {sec.title}
                </button>
              )}
            </For>
          </nav>
        </aside>

        {/* Main Settings Content */}
        <div class="w-full min-w-0 flex-1 space-y-5">
          <div class="flex items-start gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={closeSettings}
              title="Back (Esc)"
              aria-label="Back to workspace"
              class="mt-0.5 shrink-0"
            >
              <ArrowLeft size={16} />
            </Button>
            <div>
              <h1 class="m-0 text-lg font-semibold tracking-tight text-(--text)">
                Settings
              </h1>
              <p class="m-0 mt-0.5 text-xs text-(--text-muted)">
                Customize appearance, workspace panels, editor defaults, diagram
                view, and keyboard shortcuts.
              </p>
            </div>
          </div>

          {/* Appearance */}
          <Show when={matchesSection("settings-appearance")}>
            <SettingSection
              id="settings-appearance"
              title="Appearance"
              description="Choose how DBVolio looks across all screens."
              contentClass="flex items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <div class="text-xs font-medium text-(--text)">Theme</div>
                <div class="text-xs text-(--text-muted)">
                  Switch between light and dark color schemes.
                </div>
              </div>
              <div class="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/80 p-0.5">
                <Button
                  variant={theme() === "light" ? "secondary" : "ghost"}
                  size="sm"
                  class={
                    theme() === "light"
                      ? "bg-card shadow-2xs"
                      : undefined
                  }
                  onClick={() => setTheme("light")}
                >
                  <Sun size={13} />
                  Light
                </Button>
                <Button
                  variant={theme() === "dark" ? "secondary" : "ghost"}
                  size="sm"
                  class={
                    theme() === "dark"
                      ? "bg-card shadow-2xs"
                      : undefined
                  }
                  onClick={() => setTheme("dark")}
                >
                  <Moon size={13} />
                  Dark
                </Button>
              </div>
            </SettingSection>
          </Show>

          {/* Workspace */}
          <Show when={matchesSection("settings-workspace")}>
            <SettingSection
              id="settings-workspace"
              title="Workspace"
              description="Choose which workspace panels are visible by default."
              contentClass="divide-y divide-(--border)/80 p-0"
            >
              <For each={PANEL_ITEMS}>
                {(item) => (
                  <SettingRow title={item.label} description={item.description}>
                    <SettingToggleButton
                      enabled={panels()[item.id]}
                      onToggle={() => togglePanel(item.id)}
                    />
                  </SettingRow>
                )}
              </For>
            </SettingSection>
          </Show>

          {/* Editor */}
          <Show when={matchesSection("settings-editor")}>
            <SettingSection
              id="settings-editor"
              title="Editor"
              description="Typography, indentation, and code editing behavior."
              contentClass="divide-y divide-(--border)/80 p-0"
              actions={
                <SettingSectionAction onClick={resetEditorSettings}>
                  Reset defaults
                </SettingSectionAction>
              }
            >
              <SettingRow
                title="Font family"
                description="Typeface used in the DBML code editor."
              >
                <select
                  class="h-7 rounded-md border border-(--border) bg-(--bg-app) px-2 text-xs text-(--text) outline-none"
                  value={editor().fontFamily}
                  onChange={(e) =>
                    patchEditor({
                      fontFamily: e.currentTarget.value as EditorFontFamily,
                    })
                  }
                >
                  <For each={EDITOR_FONT_FAMILY_OPTIONS}>
                    {(opt) => <option value={opt.value}>{opt.label}</option>}
                  </For>
                </select>
              </SettingRow>

              <SettingRow
                title="Font size"
                description="Editor text size in pixels (10–24)."
              >
                <Input
                  type="number"
                  class="h-7 w-20 text-right font-mono text-xs"
                  value={editor().fontSize}
                  min={10}
                  max={24}
                  onChange={(e) =>
                    patchEditor({ fontSize: Number(e.currentTarget.value) })
                  }
                />
              </SettingRow>

              <SettingRow
                title="Line height"
                description="Vertical spacing per line in pixels (16–40)."
              >
                <Input
                  type="number"
                  class="h-7 w-20 text-right font-mono text-xs"
                  value={editor().lineHeight}
                  min={16}
                  max={40}
                  onChange={(e) =>
                    patchEditor({ lineHeight: Number(e.currentTarget.value) })
                  }
                />
              </SettingRow>

              <SettingRow
                title="Tab size"
                description="Number of spaces per indentation level (2–8)."
              >
                <Input
                  type="number"
                  class="h-7 w-20 text-right font-mono text-xs"
                  value={editor().tabSize}
                  min={2}
                  max={8}
                  onChange={(e) =>
                    patchEditor({ tabSize: Number(e.currentTarget.value) })
                  }
                />
              </SettingRow>

              <SettingRow
                title="Insert spaces"
                description="Insert spaces instead of tab characters."
              >
                <SettingToggleButton
                  enabled={editor().insertSpaces}
                  onToggle={() =>
                    patchEditor({ insertSpaces: !editor().insertSpaces })
                  }
                />
              </SettingRow>

              <SettingRow
                title="Word wrap"
                description="Wrap long lines to fit the editor viewport."
              >
                <SettingToggleButton
                  enabled={editor().wordWrap === "on"}
                  onToggle={() =>
                    patchEditor({
                      wordWrap: editor().wordWrap === "on" ? "off" : "on",
                    })
                  }
                />
              </SettingRow>

              <SettingRow
                title="Line numbers"
                description="Display line numbers in the editor gutter."
              >
                <SettingToggleButton
                  enabled={editor().lineNumbers === "on"}
                  onToggle={() =>
                    patchEditor({
                      lineNumbers: editor().lineNumbers === "on" ? "off" : "on",
                    })
                  }
                />
              </SettingRow>

              <SettingRow
                title="Code folding"
                description="Allow collapsing table and block definitions."
              >
                <SettingToggleButton
                  enabled={editor().folding}
                  onToggle={() => patchEditor({ folding: !editor().folding })}
                />
              </SettingRow>

              <SettingRow
                title="Highlight active line"
                description="Subtly highlight the line where the cursor is located."
              >
                <SettingToggleButton
                  enabled={editor().highlightActiveLine}
                  onToggle={() =>
                    patchEditor({
                      highlightActiveLine: !editor().highlightActiveLine,
                    })
                  }
                />
              </SettingRow>

              <SettingRow
                title="Bracket matching"
                description="Highlight matching brackets and braces."
              >
                <SettingToggleButton
                  enabled={editor().bracketMatching}
                  onToggle={() =>
                    patchEditor({
                      bracketMatching: !editor().bracketMatching,
                    })
                  }
                />
              </SettingRow>

              <SettingRow
                title="Autocompletion"
                description="Suggest DBML keywords, types, and references as you type."
              >
                <SettingToggleButton
                  enabled={editor().autocompletion}
                  onToggle={() =>
                    patchEditor({
                      autocompletion: !editor().autocompletion,
                    })
                  }
                />
              </SettingRow>

              <SettingRow
                title="Highlight selection matches"
                description="Highlight other occurrences of the selected text."
              >
                <SettingToggleButton
                  enabled={editor().highlightSelectionMatches}
                  onToggle={() =>
                    patchEditor({
                      highlightSelectionMatches:
                        !editor().highlightSelectionMatches,
                    })
                  }
                />
              </SettingRow>
            </SettingSection>
          </Show>

          {/* Diagram */}
          <Show when={matchesSection("settings-diagram")}>
            <SettingSection
              id="settings-diagram"
              title="Diagram"
              description="Canvas appearance and interaction preferences."
              contentClass="divide-y divide-(--border)/80 p-0"
            >
              <For each={DIAGRAM_TOGGLES}>
                {({ key, label, description }) => (
                  <SettingRow title={label} description={description}>
                    <SettingToggleButton
                      enabled={Boolean(diagramView()[key])}
                      onToggle={() => toggleDiagramOption(key)}
                    />
                  </SettingRow>
                )}
              </For>
            </SettingSection>
          </Show>

          {/* Recent Projects */}
          <Show when={matchesSection("settings-recent")}>
            <SettingSection
              id="settings-recent"
              title="Recent Projects"
              description="Quickly reopen recently visited DBML folders and files."
            >
              <RecentProjectsList variant="settings" onOpened={closeSettings} />
            </SettingSection>
          </Show>

          {/* Keyboard Shortcuts */}
          <Show when={matchesSection("settings-shortcuts")}>
            <KeyboardShortcutsSection />
          </Show>

          {/* About */}
          <Show when={matchesSection("settings-about")}>
            <SettingSection
              id="settings-about"
              title="About DBVolio"
              description={`Version ${appVersion()} · Desktop DBML schema designer`}
              actions={
                <>
                  <SettingSectionAction
                    onClick={() =>
                      void openUrl("https://github.com/aliwimo/dbvolio")
                    }
                  >
                    <ExternalLink size={13} />
                    GitHub
                  </SettingSectionAction>
                  <SettingSectionAction onClick={handleResetPreferences}>
                    <RotateCcw size={13} />
                    Reset Preferences
                  </SettingSectionAction>
                </>
              }
            />
          </Show>

          {/* Feedback */}
          <Show when={matchesSection("settings-feedback")}>
            <SettingSection
              id="settings-feedback"
              title="Feedback"
              description="Have a bug report, feature request, or question? Reach out at hello@codevolio.com."
              actions={
                <SettingSectionAction
                  onClick={() => {
                    void navigator.clipboard.writeText("hello@codevolio.com");
                    setCopiedEmail(true);
                    setTimeout(() => setCopiedEmail(false), 2000);
                  }}
                >
                  <Show
                    when={copiedEmail()}
                    fallback={
                      <>
                        <Copy size={13} />
                        Copy Email
                      </>
                    }
                  >
                    <Check size={13} />
                    Copied
                  </Show>
                </SettingSectionAction>
              }
            />
          </Show>
        </div>
      </div>
    </main>
  );
}
