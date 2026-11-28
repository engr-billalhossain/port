import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg" | "icon" | "icon-sm";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30",
  secondary:
    "border border-border bg-surface text-foreground hover:-translate-y-0.5 hover:border-brand/40 hover:bg-surface-2",
  ghost: "text-muted-foreground hover:bg-surface-2 hover:text-foreground",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
  icon: "size-10",
  "icon-sm": "size-9",
};

/** Deterministic button styles (no class-merging needed). */
export function buttonStyles(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Small uppercase label shown above section titles. */
export const eyebrowStyles =
  "inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand";

/** Shared surface card look. */
export const cardStyles =
  "rounded-2xl border border-border bg-surface/80 shadow-sm shadow-black/5 backdrop-blur-sm";

/** Interactive card hover effect. */
export const cardHoverStyles =
  "transition duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-xl hover:shadow-brand/5";

/** Technology chip. */
export const chipStyles =
  "inline-flex items-center rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-xs text-muted-foreground";
