import { FileText, FolderOpen, X } from "lucide-solid";
import { Show } from "solid-js";
import { useCommandKeybindingLabel } from "../keymap/format-command-keybinding";
import { useProjectStore } from "../projects/project-store";
import { DbvolioBadge } from "./DbvoilioBadge";

export function ProjectHeaderBadge() {
  const projectName = () => useProjectStore((s) => s.projectName);
  const projectScope = () => useProjectStore((s) => s.projectScope);
  const closeProject = useProjectStore.getState().closeProject;
  const closeShortcut = () => useCommandKeybindingLabel("project.close");

  const closeLabel = () =>
    projectScope() === "file" ? "Close file" : "Close folder";
  const closeTitle = () =>
    closeShortcut() ? `${closeLabel()} (${closeShortcut()})` : closeLabel();

  return (
    <Show
      when={projectName()}
      fallback={<DbvolioBadge />}
    >
      <div class="group inline-flex h-7 min-w-0 max-w-[min(160px,42vw)] items-center gap-1.5 rounded-full border border-border/80 bg-secondary/60 px-2.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/15 hover:bg-accent/70 focus-within:border-foreground/15 focus-within:bg-accent/70 min-[761px]:max-w-[min(280px,38vw)]">
        <Show
          when={projectScope() === "file"}
          fallback={
            <FolderOpen
              size={13}
              class="shrink-0 text-muted-foreground"
              aria-hidden
            />
          }
        >
          <FileText
            size={13}
            class="shrink-0 text-muted-foreground"
            aria-hidden
          />
        </Show>
        <span
          class="min-w-0 flex-1 truncate text-xs font-medium text-foreground"
          title={projectName() ?? ""}
        >
          {projectName()}
        </span>
        <button
          type="button"
          class="-mr-1 hidden h-4 w-4 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground group-hover:inline-flex group-focus-within:inline-flex"
          aria-label={closeLabel()}
          title={closeTitle()}
          onClick={() =>
            void closeProject().catch((err: unknown) => {
              const message = err instanceof Error ? err.message : String(err);
              window.alert(message);
            })
          }
        >
          <X size={12} />
        </button>
      </div>
    </Show>
  );
}
