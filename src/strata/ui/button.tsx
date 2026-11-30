"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { cn } from "@/lib/utils";
import { forceAttr, type PreviewState, type Size } from "./types";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-inverse text-on-inverse is-hover:bg-inverse/85 is-active:bg-inverse/75",
  secondary: "border border-line bg-surface text-fg is-hover:border-fg/30 is-active:bg-subtle",
  ghost: "text-fg-2 is-hover:bg-fg/5 is-hover:text-fg is-active:bg-fg/10",
  danger: "bg-danger text-on-inverse is-hover:bg-danger/90 is-active:bg-danger/80",
};

const sizes: Record<Size, string> = {
  sm: "h-control-sm px-3.5 text-[0.8125rem] gap-1.5",
  md: "h-control px-4 text-[0.875rem] gap-2",
  lg: "h-control-lg px-7 text-[1rem] font-semibold gap-2.5",
};

export function Spinner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden className={cn("st-spin shrink-0", className)}>
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: Size;
  loading?: boolean;
  /** Preview-only: force hover, focus or active styling. */
  force?: PreviewState;
  leading?: ReactNode;
  trailing?: ReactNode;
};

/** Triggers an action. One primary button per view. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", loading = false, force, leading, trailing, className, children, disabled, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...forceAttr(force)}
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-control font-medium transition-[background-color,border-color,box-shadow,color,transform] duration-200 ease-[var(--ease-strata)] active:scale-[0.99]",
        "is-focus:ring-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45",
        loading && "disabled:cursor-progress disabled:opacity-80",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {loading ? <Spinner /> : leading}
      {children}
      {!loading && trailing}
    </button>
  );
});

/**
 * Icon-only button. A visible tooltip and an accessible label are required, because the
 * icon alone does not tell everyone what the button does.
 */
export function IconButton({
  label,
  children,
  size = "md",
  variant = "ghost",
  className,
  tooltipSide = "bottom",
  ...rest
}: Omit<ButtonProps, "children" | "aria-label"> & { label: string; children: ReactNode; tooltipSide?: "top" | "bottom" | "left" | "right" }) {
  const square: Record<Size, string> = { sm: "w-control-sm px-0", md: "w-control px-0", lg: "w-control-lg px-0" };
  return (
    <Tooltip content={label} side={tooltipSide}>
      <Button aria-label={label} size={size} variant={variant} className={cn(square[size], className)} {...rest}>
        {children}
      </Button>
    </Tooltip>
  );
}

export function Tooltip({
  content,
  children,
  side = "top",
  open,
}: {
  content: ReactNode;
  children: React.ReactElement;
  side?: "top" | "bottom" | "left" | "right";
  /** Preview-only: keep the tooltip open. */
  open?: boolean;
}) {
  return (
    <BaseTooltip.Root open={open}>
      <BaseTooltip.Trigger delay={250} render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={8} className="z-[80]">
          <BaseTooltip.Popup className="max-w-[15rem] rounded-lg bg-inverse px-2.5 py-1.5 text-[0.75rem] font-medium leading-snug text-on-inverse shadow-overlay transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0">
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}

export function TooltipProvider({ children }: { children: ReactNode }) {
  return <BaseTooltip.Provider delay={250}>{children}</BaseTooltip.Provider>;
}
