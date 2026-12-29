import { Settings } from "lucide-solid";
import { useCommandKeybindingLabel } from "../keymap/format-command-keybinding";
import { useUiStore } from "../../shared/stores/ui-store";
import { Button } from "../../shared/ui";

export function SettingsButton() {
  const settingsOpen = () => useUiStore((s) => s.settingsOpen);
  const toggleSettings = useUiStore.getState().toggleSettings;
  const settingsShortcut = () => useCommandKeybindingLabel("settings.open");

  return (
    <Button
      variant={settingsOpen() ? "secondary" : "ghost"}
      size="icon"
      title={
        settingsShortcut() ? `Settings (${settingsShortcut()})` : "Settings"
      }
      aria-label="Settings"
      aria-pressed={settingsOpen()}
      onClick={toggleSettings}
    >
      <Settings size={15} />
    </Button>
  );
}
