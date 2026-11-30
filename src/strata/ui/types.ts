export const PREVIEW_STATES = [
  "default",
  "hover",
  "focus",
  "active",
  "disabled",
  "loading",
  "error",
  "empty",
  "selected",
  "readonly",
] as const;

export type PreviewState = (typeof PREVIEW_STATES)[number];
export type Size = "sm" | "md" | "lg";
export type Theme = "light" | "dark";
export type Density = "comfortable" | "compact";

/** Interaction states a preview can force onto a control through data-force. */
export const forceAttr = (state?: PreviewState) =>
  state === "hover" || state === "focus" || state === "active" ? { "data-force": state } : {};

export const stateLabel: Record<PreviewState, string> = {
  default: "Default",
  hover: "Hover",
  focus: "Focus",
  active: "Active",
  disabled: "Disabled",
  loading: "Loading",
  error: "Error",
  empty: "Empty",
  selected: "Selected",
  readonly: "Read-only",
};
