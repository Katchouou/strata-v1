"use client";

import { type ReactNode } from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { Toast } from "@base-ui/react/toast";
import { cn } from "@/lib/utils";
import { useUiT } from "./locale";

const CloseGlyph = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
);

const backdrop =
  "fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0";

/* ---------------------------------------------------------------- Dialog */

/**
 * Focused task without leaving the page. Focus moves into the dialog, is trapped while it
 * is open, and returns to the trigger on close. Escape and the close button dismiss it.
 */
export function Dialog({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  footer,
  size = "md",
  dismissible = true,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactElement;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg";
  dismissible?: boolean;
}) {
  const t = useUiT();
  const width = { sm: "max-w-[26rem]", md: "max-w-[32rem]", lg: "max-w-[44rem]" }[size];
  return (
    <BaseDialog.Root open={open} onOpenChange={(o) => onOpenChange?.(o)} disablePointerDismissal={!dismissible}>
      {trigger && <BaseDialog.Trigger render={trigger} />}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={backdrop} />
        <BaseDialog.Popup
          className={cn(
            "fixed left-1/2 top-1/2 z-[71] flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[28px] border border-line bg-surface text-fg shadow-overlay outline-none",
            "transition-[opacity,transform] duration-200 ease-[var(--ease-strata)] data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0",
            width,
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
            <div>
              <BaseDialog.Title className="text-[length:var(--text-h3)] font-semibold tracking-[-0.01em]">{title}</BaseDialog.Title>
              {description && <BaseDialog.Description className="mt-1 text-[0.9375rem] text-fg-2">{description}</BaseDialog.Description>}
            </div>
            <BaseDialog.Close aria-label={t("Close dialog", "关闭对话框")} className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-fg/40 hover:text-fg">
              <CloseGlyph />
            </BaseDialog.Close>
          </div>
          {children && <div className="overflow-y-auto px-6 py-5 text-[0.9375rem]">{children}</div>}
          {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line bg-subtle px-6 py-4">{footer}</div>}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

export const DialogClose = BaseDialog.Close;

/* ---------------------------------------------------------------- Drawer */

/** Side panel for secondary tasks that need more room than a dialog, such as filters or record details. */
export function Drawer({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  footer,
  side = "right",
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactElement;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  side?: "right" | "left";
}) {
  const t = useUiT();
  return (
    <BaseDialog.Root open={open} onOpenChange={(o) => onOpenChange?.(o)}>
      {trigger && <BaseDialog.Trigger render={trigger} />}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={backdrop} />
        <BaseDialog.Popup
          className={cn(
            "fixed inset-y-3 z-[71] flex w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[28px] border border-line bg-surface text-fg shadow-overlay outline-none transition-transform duration-300 ease-[var(--ease-strata)]",
            side === "right"
              ? "right-3 data-[ending-style]:translate-x-[110%] data-[starting-style]:translate-x-[110%]"
              : "left-3 data-[ending-style]:-translate-x-[110%] data-[starting-style]:-translate-x-[110%]",
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div>
              <BaseDialog.Title className="text-[1.0625rem] font-semibold tracking-[-0.01em]">{title}</BaseDialog.Title>
              {description && <BaseDialog.Description className="mt-1 text-[0.875rem] text-fg-2">{description}</BaseDialog.Description>}
            </div>
            <BaseDialog.Close aria-label={t("Close panel", "关闭面板")} className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-fg/40 hover:text-fg">
              <CloseGlyph />
            </BaseDialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4 text-[0.875rem]">{children}</div>
          {footer && <div className="flex justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

/* ----------------------------------------------------------------- Toast */

export type ToastTone = "neutral" | "success" | "danger";

/** Brief, non-blocking confirmation. Announced politely to screen readers; never the only place an error appears. */
export function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <Toast.Provider timeout={4000} limit={3}>
      {children}
      <Toast.Portal>
        <Toast.Viewport className="fixed bottom-4 right-4 z-[95] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2 outline-none">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function ToastList() {
  const t = useUiT();
  const { toasts } = Toast.useToastManager();
  return toasts.map((item) => {
    const tone = (item.type as ToastTone | undefined) ?? "neutral";
    return (
      <Toast.Root
        key={item.id}
        toast={item}
        className="st-rise flex items-start gap-3 rounded-[20px] border border-line bg-surface/90 p-3.5 text-fg shadow-lg backdrop-blur-md transition-opacity duration-200 data-[ending-style]:opacity-0"
      >
        <ToastIcon tone={tone} />
        <div className="min-w-0 flex-1">
          <Toast.Title className="text-[0.875rem] font-medium" />
          <Toast.Description className="mt-0.5 text-[0.8125rem] text-fg-2" />
        </div>
        <Toast.Close aria-label={t("Dismiss notification", "关闭通知")} className="flex size-6 shrink-0 items-center justify-center rounded-full text-fg-3 hover:bg-subtle hover:text-fg">
          <CloseGlyph />
        </Toast.Close>
      </Toast.Root>
    );
  });
}

export function ToastIcon({ tone }: { tone: ToastTone }) {
  const color = tone === "success" ? "text-success" : tone === "danger" ? "text-danger" : "text-fg-2";
  return (
    <span className={cn("mt-0.5 flex shrink-0", color)} aria-hidden>
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="8" r="6.3" />
        {tone === "success" ? <path d="M5.5 8.2 7.2 9.9l3.3-3.6" /> : tone === "danger" ? <path d="M8 4.8v3.7M8 11v.1" /> : <path d="M8 7.3v3.6M8 5v.1" />}
      </svg>
    </span>
  );
}

export const useToast = Toast.useToastManager;
