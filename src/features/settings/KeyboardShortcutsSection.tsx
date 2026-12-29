import { Search } from "lucide-solid";
import {
  createMemo,
  createSignal,
  For,
  onCleanup,
  onMount,
  Show,
} from "solid-js";
import {
  Button,
  Input,
  SettingSection,
  SettingSectionAction,
} from "../../shared/ui";
import { COMMAND_DEFINITIONS } from "../keymap/commands";
import {
  formatKeybinding,
  keybindingFromKeyboardEvent,
} from "../keymap/default-keybindings";
import { useKeymapStore } from "../keymap/keymap-store";
import {
  findConflictingCommand,
  getEffectiveKeybinding,
} from "../keymap/resolve-keybindings";

export function KeyboardShortcutsSection() {
  const overrides = () => useKeymapStore((s) => s.overrides);
  const setOverride = useKeymapStore.getState().setOverride;
  const resetOverride = useKeymapStore.getState().resetOverride;
  const resetAllOverrides = useKeymapStore.getState().resetAllOverrides;
  const recordingCommandId = () => useKeymapStore((s) => s.recordingCommandId);
  const startRecording = useKeymapStore.getState().startRecording;
  const stopRecording = useKeymapStore.getState().stopRecording;

  const [query, setQuery] = createSignal("");
  const [conflictMessage, setConflictMessage] = createSignal<string | null>(
    null,
  );

  const filtered = createMemo(() => {
    const q = query().trim().toLowerCase();
    if (!q) return COMMAND_DEFINITIONS;
    return COMMAND_DEFINITIONS.filter(
      (cmd) =>
        cmd.title.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q) ||
        cmd.id.toLowerCase().includes(q),
    );
  });

  const onKeyDown = (event: KeyboardEvent) => {
    const recId = recordingCommandId();
    if (!recId) return;

    event.preventDefault();
    event.stopPropagation();

    if (event.key === "Escape") {
      stopRecording();
      setConflictMessage(null);
      return;
    }

    if (event.key === "Backspace" || event.key === "Delete") {
      setOverride(recId, null);
      stopRecording();
      setConflictMessage(null);
      return;
    }

    const binding = keybindingFromKeyboardEvent(event);
    if (!binding) return;

    const conflict = findConflictingCommand(binding, overrides(), recId);
    if (conflict) {
      setConflictMessage(
        `Already bound to “${COMMAND_DEFINITIONS.find((c) => c.id === conflict)?.title ?? conflict}”. Press Esc to cancel.`,
      );
      return;
    }

    setOverride(recId, binding);
    stopRecording();
    setConflictMessage(null);
  };

  onMount(() => {
    window.addEventListener("keydown", onKeyDown, true);
    onCleanup(() => window.removeEventListener("keydown", onKeyDown, true));
  });

  return (
    <SettingSection
      id="settings-shortcuts"
      title="Keyboard Shortcuts"
      description="Click a shortcut to record a new key combination. Press Backspace to clear."
      contentClass="divide-y divide-(--border)/80 p-0"
      actions={
        <SettingSectionAction onClick={resetAllOverrides}>
          Reset all
        </SettingSectionAction>
      }
    >
      <div class="px-5 py-3">
        <div class="relative">
          <Search
            size={13}
            class="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-(--text-muted)"
          />
          <Input
            class="h-8 w-full pl-8 text-xs"
            placeholder="Filter shortcuts…"
            value={query()}
            onInput={(e) => setQuery(e.currentTarget.value)}
          />
        </div>
        <Show when={conflictMessage()}>
          <div
            class="mt-2 rounded-md border border-(--danger)/40 bg-(--danger)/10 px-3 py-1.5 text-xs text-(--danger)"
            role="alert"
          >
            {conflictMessage()}
          </div>
        </Show>
      </div>

      <For each={filtered()}>
        {(cmd) => {
          const binding = () => getEffectiveKeybinding(cmd.id, overrides());
          const isRecording = () => recordingCommandId() === cmd.id;
          const hasOverride = () => cmd.id in overrides();

          return (
            <div class="flex items-center justify-between gap-4 px-5 py-3">
              <div class="min-w-0">
                <div class="text-xs font-medium text-(--text)">{cmd.title}</div>
                <div class="text-xs text-(--text-muted)">{cmd.category}</div>
              </div>
              <div class="flex shrink-0 items-center gap-2">
                <Button
                  variant={isRecording() ? "default" : "secondary"}
                  size="sm"
                  class="font-mono text-[11px]"
                  onClick={() => {
                    if (isRecording()) {
                      stopRecording();
                      setConflictMessage(null);
                    } else {
                      startRecording(cmd.id);
                      setConflictMessage(null);
                    }
                  }}
                >
                  <Show when={!isRecording()} fallback="Press keys… (Esc)">
                    <Show when={binding()} fallback="Unset">
                      {formatKeybinding(binding()!)}
                    </Show>
                  </Show>
                </Button>
                <Show when={hasOverride()}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => resetOverride(cmd.id)}
                  >
                    Reset
                  </Button>
                </Show>
              </div>
            </div>
          );
        }}
      </For>
    </SettingSection>
  );
}
