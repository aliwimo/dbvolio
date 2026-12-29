import { splitProps, type JSX } from "solid-js";

export type TextareaProps = JSX.TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea(props: TextareaProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <textarea
      class={`flex min-h-[60px] w-full rounded-md border border-input bg-card px-2.5 py-1.5 text-xs text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50 ${local.class ?? ""}`}
      {...rest}
    />
  );
}
