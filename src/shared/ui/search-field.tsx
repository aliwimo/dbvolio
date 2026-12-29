import { Search } from "lucide-solid";
import { Show, type JSX } from "solid-js";
import { Input } from "./input";

export function SearchField(props: {
  value: string;
  placeholder: string;
  ariaLabel: string;
  class?: string;
  onInput: (value: string) => void;
  trailing?: JSX.Element;
}) {
  return (
    <div class={`search-field relative flex items-center ${props.class ?? ""}`}>
      <Search
        size={12}
        class="pointer-events-none absolute left-2.5 text-muted-foreground"
        aria-hidden
      />
      <Input
        class={`pl-7 ${props.trailing ? "pr-8" : ""}`}
        placeholder={props.placeholder}
        value={props.value}
        aria-label={props.ariaLabel}
        onInput={(e) => props.onInput(e.currentTarget.value)}
      />
      <Show when={props.trailing}>
        <div class="absolute right-1.5 flex items-center">{props.trailing}</div>
      </Show>
    </div>
  );
}
