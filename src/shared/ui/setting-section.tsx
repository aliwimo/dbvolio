import { Show, type JSX } from "solid-js";
import { Button, type ButtonProps } from "./button";

export interface SettingSectionActionProps
  extends Omit<ButtonProps, "variant" | "size"> {}

/**
 * Standardized header action button for Settings sections.
 */
export function SettingSectionAction(props: SettingSectionActionProps) {
  return <Button variant="outline" size="sm" {...props} />;
}

export interface SettingSectionProps {
  id?: string;
  title: string;
  description?: string;
  actions?: JSX.Element;
  contentClass?: string;
  children?: JSX.Element;
}

/**
 * Reusable card section for Settings pages matching the Codevolio standard.
 */
export function SettingSection(props: SettingSectionProps) {
  return (
    <section
      id={props.id}
      class="scroll-mt-4 rounded-2xl border border-(--border) bg-(--bg-panel) text-(--text) shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
    >
      <div
        class={`flex flex-col gap-1 px-5 py-4 ${
          props.children ? "border-b border-(--border)/70" : ""
        } ${props.actions ? "sm:flex-row sm:items-center sm:justify-between sm:gap-4" : ""}`}
      >
        <div class="min-w-0">
          <h2 class="m-0 text-sm font-semibold leading-none tracking-tight text-(--text)">
            {props.title}
          </h2>
          <Show when={props.description}>
            <p class="m-0 mt-1 text-xs text-(--text-muted)">
              {props.description}
            </p>
          </Show>
        </div>
        <Show when={props.actions}>
          <div class="flex shrink-0 items-center gap-2">{props.actions}</div>
        </Show>
      </div>
      <Show when={props.children}>
        <div class={props.contentClass ?? "p-5"}>{props.children}</div>
      </Show>
    </section>
  );
}

export interface SettingRowProps {
  title: string;
  description?: string;
  children: JSX.Element;
}

/**
 * Standard horizontal row inside a SettingSection body.
 */
export function SettingRow(props: SettingRowProps) {
  return (
    <div class="flex items-center justify-between gap-4 px-5 py-3">
      <div class="min-w-0">
        <div class="text-xs font-medium text-(--text)">{props.title}</div>
        <Show when={props.description}>
          <div class="mt-0.5 text-xs text-(--text-muted)">
            {props.description}
          </div>
        </Show>
      </div>
      <div class="shrink-0">{props.children}</div>
    </div>
  );
}
