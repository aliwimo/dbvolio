import { splitProps, type JSX } from "solid-js";

export type LabelProps = JSX.LabelHTMLAttributes<HTMLLabelElement>;

export function Label(props: LabelProps) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <label
      class={`text-xs font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${local.class ?? ""}`}
      {...rest}
    />
  );
}
