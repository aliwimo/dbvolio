import { Check } from "lucide-solid";
import { splitProps, type JSX } from "solid-js";

export type CheckboxProps = Omit<
  JSX.InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

export function Checkbox(props: CheckboxProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <span class={`relative inline-flex h-4 w-4 shrink-0 items-center justify-center ${local.class ?? ""}`}>
      <input
        type="checkbox"
        class="peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0"
        {...rest}
      />
      <span
        class="pointer-events-none flex h-4 w-4 items-center justify-center rounded border border-input bg-background text-primary-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-1 peer-focus-visible:ring-ring peer-disabled:opacity-50 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
        aria-hidden="true"
      >
        <Check size={12} stroke-width={3} />
      </span>
    </span>
  );
}
