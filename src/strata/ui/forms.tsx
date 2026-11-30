"use client";

import { forwardRef, useId, useMemo, useRef, useState, type InputHTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Popover } from "@base-ui/react/popover";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "@/lib/utils";
import { Spinner } from "./button";
import { useStrataLocale, useUiT, type StrataLocale } from "./locale";
import { forceAttr, type PreviewState, type Size } from "./types";

const controlBase =
  "w-full rounded-control border bg-surface text-fg outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-fg-3";
const controlTone = (invalid?: boolean) =>
  invalid
    ? "border-danger is-focus:ring-focus focus:ring-focus"
    : "border-line is-hover:border-fg/30 is-focus:border-fg is-focus:ring-focus focus:border-fg focus:ring-focus";
const controlSize: Record<Size, string> = {
  sm: "h-control-sm px-3.5 text-[0.8125rem]",
  md: "h-control px-4 text-[0.875rem]",
  lg: "h-control-lg px-5 text-[0.9375rem]",
};
const disabledStyle = "disabled:cursor-not-allowed disabled:bg-subtle disabled:text-fg-3 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50";

/* ------------------------------------------------------------- FormField */

type FieldRender = { id: string; describedBy?: string; invalid: boolean };

/** Label, hint and error message for one control, wired up with ids for screen readers. */
export function FormField({
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  children: (field: FieldRender) => ReactNode;
  className?: string;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[0.8125rem] font-medium text-fg">
        {label}
        {required && (
          <span aria-hidden className="ml-0.5 text-danger">
            *
          </span>
        )}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {error ? (
        <p id={errorId} className="flex items-center gap-1.5 text-[0.8125rem] text-danger">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <circle cx="8" cy="8" r="6.2" />
            <path d="M8 4.8v3.6M8 10.9v.1" strokeLinecap="round" />
          </svg>
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="text-[0.8125rem] text-fg-2">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/* ----------------------------------------------------------------- Input */

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  size?: Size;
  invalid?: boolean;
  loading?: boolean;
  leading?: ReactNode;
  force?: PreviewState;
};

/** Single-line text entry. Always pair with a visible label through FormField. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = "md", invalid, loading, leading, force, className, ...rest },
  ref,
) {
  const t = useUiT();
  const hasAdornment = Boolean(leading) || loading;
  return (
    <div className="relative w-full">
      {leading && <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-fg-3">{leading}</span>}
      <input
        ref={ref}
        aria-invalid={invalid || undefined}
        aria-busy={loading || undefined}
        {...forceAttr(force)}
        className={cn(
          controlBase,
          controlTone(invalid),
          controlSize[size],
          disabledStyle,
          "read-only:bg-subtle read-only:text-fg-2",
          leading && "pl-10",
          hasAdornment && "pr-10",
          className,
        )}
        {...rest}
      />
      {loading && (
        <span className="absolute inset-y-0 right-4 flex items-center text-fg-2">
          <Spinner />
          <span className="sr-only">{t("Loading", "加载中")}</span>
        </span>
      )}
    </div>
  );
});

/* ---------------------------------------------------------------- Select */

export type SelectOption = { value: string; label: string; disabled?: boolean };

const Chevron = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 6l4 4 4-4" />
  </svg>
);
const Check = ({ size = 14 }: { size?: number }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
  </svg>
);

/** Pick one value from a short list (up to ~12 options). Use Command Menu for long lists. */
export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  size = "md",
  invalid,
  disabled,
  readOnly,
  loading,
  open,
  force,
  id,
  describedBy,
  className,
  "aria-label": ariaLabel,
}: {
  options: SelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  size?: Size;
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  open?: boolean;
  force?: PreviewState;
  id?: string;
  describedBy?: string;
  className?: string;
  "aria-label"?: string;
}) {
  const t = useUiT();
  const items = useMemo(() => options.map((o) => ({ value: o.value, label: o.label })), [options]);
  return (
    <BaseSelect.Root
      items={items}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => onValueChange?.((v as string | null) ?? null)}
      disabled={disabled || loading}
      readOnly={readOnly}
      open={open}
    >
      <BaseSelect.Trigger
        id={id}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        aria-busy={loading || undefined}
        {...forceAttr(force)}
        className={cn(
          controlBase,
          controlTone(invalid),
          controlSize[size],
          "flex items-center justify-between gap-2 text-left data-[popup-open]:border-fg",
          disabled && "cursor-not-allowed bg-subtle text-fg-3",
          readOnly && "bg-subtle text-fg-2",
          className,
        )}
      >
        <BaseSelect.Value className="truncate data-[placeholder]:text-fg-3" placeholder={placeholder ?? t("Select…", "请选择…")} />
        <BaseSelect.Icon className="text-fg-2">{loading ? <Spinner /> : <Chevron />}</BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={6} alignItemWithTrigger={false} className="z-[85]">
          <BaseSelect.Popup className="max-h-[min(20rem,var(--available-height))] min-w-[var(--anchor-width)] overflow-y-auto rounded-2xl border border-line bg-surface p-1.5 text-fg shadow-overlay outline-none">
            {options.map((o) => (
              <BaseSelect.Item
                key={o.value}
                value={o.value}
                disabled={o.disabled}
                className="flex cursor-default items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-[0.875rem] outline-none data-[disabled]:opacity-40 data-[highlighted]:bg-subtle data-[selected]:font-medium"
              >
                <BaseSelect.ItemText>{o.label}</BaseSelect.ItemText>
                <BaseSelect.ItemIndicator className="text-accent">
                  <Check />
                </BaseSelect.ItemIndicator>
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}

/* -------------------------------------------------------------- Checkbox */

export function Checkbox({
  label,
  description,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  readOnly,
  invalid,
  indeterminate,
  force,
}: {
  label: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  indeterminate?: boolean;
  force?: PreviewState;
}) {
  return (
    <label className={cn("flex items-start gap-2.5 text-[0.875rem]", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}>
      <BaseCheckbox.Root
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={(c) => onCheckedChange?.(c)}
        disabled={disabled}
        readOnly={readOnly}
        indeterminate={indeterminate}
        aria-invalid={invalid || undefined}
        {...forceAttr(force)}
        className={cn(
          "mt-0.5 flex size-[1.125rem] shrink-0 items-center justify-center rounded-[5px] border bg-surface text-on-inverse outline-none transition-colors",
          invalid ? "border-danger" : "border-line-strong is-hover:border-fg-2",
          "is-focus:ring-focus data-[checked]:border-inverse data-[checked]:bg-inverse data-[indeterminate]:border-inverse data-[indeterminate]:bg-inverse",
          readOnly && "data-[checked]:border-fg-3 data-[checked]:bg-fg-3",
        )}
      >
        <BaseCheckbox.Indicator className="flex data-[unchecked]:hidden">
          {indeterminate ? (
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
              <path d="M4 8h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <Check size={12} />
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span className="flex flex-col gap-0.5">
        <span className="text-fg">{label}</span>
        {description && <span className="text-[0.8125rem] text-fg-2">{description}</span>}
      </span>
    </label>
  );
}

/* ----------------------------------------------------------- Radio group */

export function RadioGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  readOnly,
  invalid,
  force,
  orientation = "vertical",
  "aria-label": ariaLabel,
}: {
  options: (SelectOption & { description?: string })[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  force?: PreviewState;
  orientation?: "vertical" | "horizontal";
  "aria-label"?: string;
}) {
  return (
    <BaseRadioGroup
      aria-label={ariaLabel}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => onValueChange?.(v as string)}
      disabled={disabled}
      readOnly={readOnly}
      className={cn("flex gap-3", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap")}
    >
      {options.map((o, i) => (
        <label
          key={o.value}
          className={cn("flex items-start gap-2.5 text-[0.875rem]", disabled || o.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}
        >
          <Radio.Root
            value={o.value}
            disabled={o.disabled}
            aria-invalid={invalid || undefined}
            {...(i === 0 ? forceAttr(force) : {})}
            className={cn(
              "mt-0.5 flex size-[1.125rem] shrink-0 items-center justify-center rounded-full border bg-surface outline-none transition-colors",
              invalid ? "border-danger" : "border-line-strong is-hover:border-fg-2",
              "is-focus:ring-focus data-[checked]:border-inverse",
            )}
          >
            <Radio.Indicator className={cn("size-2 rounded-full data-[unchecked]:hidden", readOnly ? "bg-fg-3" : "bg-inverse")} />
          </Radio.Root>
          <span className="flex flex-col gap-0.5">
            <span className="text-fg">{o.label}</span>
            {o.description && <span className="text-[0.8125rem] text-fg-2">{o.description}</span>}
          </span>
        </label>
      ))}
    </BaseRadioGroup>
  );
}

/* ---------------------------------------------------------------- Switch */

export function Switch({
  label,
  description,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  readOnly,
  loading,
  force,
}: {
  label: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  force?: PreviewState;
}) {
  return (
    <label className={cn("flex items-center justify-between gap-4 text-[0.875rem]", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}>
      <span className="flex flex-col gap-0.5">
        <span className="text-fg">{label}</span>
        {description && <span className="text-[0.8125rem] text-fg-2">{description}</span>}
      </span>
      <span className="flex items-center gap-2">
        {loading && <Spinner className="text-fg-2" />}
        <BaseSwitch.Root
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={(c) => onCheckedChange?.(c)}
          disabled={disabled || loading}
          readOnly={readOnly}
          aria-busy={loading || undefined}
          {...forceAttr(force)}
          className={cn(
            "relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border border-transparent bg-muted p-0.5 outline-none transition-colors",
            "is-hover:bg-line-strong is-focus:ring-focus data-[checked]:bg-inverse",
            readOnly && "data-[checked]:bg-fg-3",
          )}
        >
          <BaseSwitch.Thumb className="size-5 rounded-full bg-surface shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-transform duration-200 ease-[var(--ease-strata)] data-[checked]:translate-x-4" />
        </BaseSwitch.Root>
      </span>
    </label>
  );
}

/* ----------------------------------------------------------- Date picker */

const WEEKDAYS: Record<StrataLocale, string[]> = { en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], zh: ["一", "二", "三", "四", "五", "六", "日"] };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthTitle = (d: Date, lang: StrataLocale) => (lang === "zh" ? `${d.getFullYear()}年${d.getMonth() + 1}月` : `${MONTHS[d.getMonth()]} ${d.getFullYear()}`);
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const formatDate = (d: Date, lang: StrataLocale = "en") =>
  lang === "zh" ? `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日` : `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}, ${d.getFullYear()}`;

function Calendar({ selected, onSelect, initialMonth }: { selected: Date | null; onSelect: (d: Date) => void; initialMonth: Date }) {
  const lang = useStrataLocale();
  const t = useUiT();
  const [month, setMonth] = useState(new Date(initialMonth.getFullYear(), initialMonth.getMonth(), 1));
  const [focused, setFocused] = useState<Date>(selected ?? initialMonth);
  const gridRef = useRef<HTMLDivElement>(null);

  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    return Array.from({ length: 42 }, (_, i) => addDays(first, i - offset));
  }, [month]);

  const move = (to: Date) => {
    setFocused(to);
    if (to.getMonth() !== month.getMonth() || to.getFullYear() !== month.getFullYear()) setMonth(new Date(to.getFullYear(), to.getMonth(), 1));
    requestAnimationFrame(() => gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${to.toDateString()}"]`)?.focus());
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in step) {
      e.preventDefault();
      move(addDays(focused, step[e.key]));
    } else if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      move(new Date(focused.getFullYear(), focused.getMonth() + (e.key === "PageUp" ? -1 : 1), focused.getDate()));
    }
  };

  return (
    <div className="w-[17.5rem] p-3">
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          aria-label={t("Previous month", "上个月")}
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
          className="flex size-8 items-center justify-center rounded-full text-fg-2 hover:bg-subtle hover:text-fg"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M10 3.5 5.5 8l4.5 4.5" />
          </svg>
        </button>
        <p className="text-[0.875rem] font-semibold" aria-live="polite">
          {monthTitle(month, lang)}
        </p>
        <button
          type="button"
          aria-label={t("Next month", "下个月")}
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
          className="flex size-8 items-center justify-center rounded-full text-fg-2 hover:bg-subtle hover:text-fg"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M6 3.5 10.5 8 6 12.5" />
          </svg>
        </button>
      </div>
      <div role="grid" aria-label={monthTitle(month, lang)} ref={gridRef} onKeyDown={onKeyDown}>
        <div role="row" className="grid grid-cols-7">
          {WEEKDAYS[lang].map((d) => (
            <span role="columnheader" key={d} className="py-1 text-center text-[0.6875rem] font-medium text-fg-3">
              {d}
            </span>
          ))}
        </div>
        {Array.from({ length: 6 }, (_, w) => (
          <div role="row" key={w} className="grid grid-cols-7">
            {days.slice(w * 7, w * 7 + 7).map((d) => {
              const isSelected = selected ? sameDay(d, selected) : false;
              const outside = d.getMonth() !== month.getMonth();
              return (
                <span role="gridcell" key={d.toISOString()} aria-selected={isSelected}>
                  <button
                    type="button"
                    data-day={d.toDateString()}
                    tabIndex={sameDay(d, focused) ? 0 : -1}
                    onClick={() => onSelect(d)}
                    aria-label={formatDate(d, lang)}
                    className={cn(
                      "nums mx-auto flex size-9 items-center justify-center rounded-full text-[0.8125rem] outline-none transition-colors focus-visible:ring-focus",
                      isSelected ? "bg-inverse font-semibold text-on-inverse" : "hover:bg-subtle",
                      outside && !isSelected && "text-fg-3",
                    )}
                  >
                    {d.getDate()}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Pick a single date. Typing is not required: the calendar is fully keyboard operable. */
export function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  placeholder,
  invalid,
  disabled,
  readOnly,
  loading,
  open,
  force,
  id,
  describedBy,
  size = "md",
}: {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (d: Date) => void;
  placeholder?: string;
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  open?: boolean;
  force?: PreviewState;
  id?: string;
  describedBy?: string;
  size?: Size;
}) {
  const lang = useStrataLocale();
  const t = useUiT();
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const [isOpen, setOpen] = useState(false);
  const current = value !== undefined ? value : inner;
  const locked = disabled || readOnly || loading;

  return (
    <Popover.Root open={open ?? isOpen} onOpenChange={(o) => !locked && setOpen(o)}>
      <Popover.Trigger
        id={id}
        disabled={disabled || loading}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        aria-busy={loading || undefined}
        {...forceAttr(force)}
        className={cn(
          controlBase,
          controlTone(invalid),
          controlSize[size],
          "flex items-center justify-between gap-2 text-left data-[popup-open]:border-fg",
          disabled && "cursor-not-allowed bg-subtle text-fg-3",
          readOnly && "bg-subtle text-fg-2",
        )}
      >
        <span className={cn("nums truncate", !current && "text-fg-3")}>{current ? formatDate(current, lang) : (placeholder ?? t("Pick a date", "选择日期"))}</span>
        {loading ? (
          <Spinner className="text-fg-2" />
        ) : (
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.4" className="text-fg-2" aria-hidden>
            <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" />
            <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" strokeLinecap="round" />
          </svg>
        )}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={6} align="start" className="z-[85]">
          <Popover.Popup className="rounded-[20px] border border-line bg-surface text-fg shadow-overlay outline-none">
            <Calendar
              selected={current}
              initialMonth={current ?? new Date(2026, 10, 24)}
              onSelect={(d) => {
                setInner(d);
                onValueChange?.(d);
                setOpen(false);
              }}
            />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
