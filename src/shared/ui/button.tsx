import { splitProps, type JSX } from "solid-js";

export type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "link";

export type ButtonSize = "default" | "sm" | "lg" | "icon";

export type ButtonProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "bg-primary text-primary-foreground border-transparent shadow-xs hover:bg-primary/90",
  secondary:
    "bg-secondary text-secondary-foreground border-border/80 hover:bg-accent hover:border-foreground/15",
  outline:
    "border-border bg-card text-foreground shadow-2xs hover:bg-accent/70 hover:text-accent-foreground hover:border-foreground/15",
  ghost:
    "bg-transparent text-muted-foreground border-transparent hover:bg-accent/80 hover:text-foreground",
  destructive:
    "bg-destructive text-destructive-foreground border-transparent shadow-2xs hover:bg-destructive/90",
  link:
    "bg-transparent text-primary border-transparent underline-offset-4 hover:underline p-0 h-auto",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "h-8 px-3.5 py-1.5 text-xs",
  sm: "h-7 px-2.5 text-[11px]",
  lg: "h-9 px-4 text-sm",
  icon: "h-8 w-8 p-0",
};

export function Button(props: ButtonProps) {
  const [local, rest] = splitProps(props, ["variant", "size", "class", "type"]);
  const variant = () => local.variant ?? "default";
  const size = () => local.size ?? "default";

  return (
    <button
      type={local.type ?? "button"}
      class={`ui-btn ui-btn-${size()} inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-1 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none ${variantClasses[variant()]} ${sizeClasses[size()]} ${local.class ?? ""}`}
      {...rest}
    />
  );
}
