# DatePicker / DateRangePicker

Selects a date, a date range, or a month. Figma Date picker `2177:34705`.

This directory exports two components:

| Component | What it is |
|---|---|
| `DatePicker` | The calendar card itself (day view or month view), drawn directly on the page or in a popover |
| `DateRangePicker` | A range input. When nothing is selected it shows "选择日期" (Select date); once selected it shows the start and end dates. Clicking opens a single-month calendar, and the selection takes effect after clicking "确定" (Confirm) |

## 1 · Import

```tsx
import { DatePicker, DateRangePicker } from '@molar/design-system';
```

## 2 · Usage

Filtering a list page by time (most common):

```tsx
const [range, setRange] = useState<[Date, Date] | null>(null);
<DateRangePicker value={range} onChange={setRange} />
```

- Selections in the calendar are first stored as a draft, and `onChange` is called only after clicking "确定"; pressing Esc or clicking outside closes it and discards the draft.
- If only one day is clicked before "确定", the range is that single day.
- When there is a value, hovering the input shows a clear button on the right (the same as the clear in Input / Search); clicking it calls `onChange(null)`. "清除" (Clear) in the calendar also calls `onChange(null)`.

Single-day calendar:

```tsx
<DatePicker value={date} onChange={setDate} />
```

Range calendar (after the start is selected, hovering a date previews the range):

```tsx
<DatePicker mode="range" value={range} onChange={setRange} onConfirm={commit} />
```

Month:

```tsx
<DatePicker picker="month" value={month} onChange={setMonth} />  {/* Returns the 1st of that month */}
```

## 3 · Which one to use

| Usage | Width | Default footer | Selection method |
|---|---|---|---|
| `DatePicker` (single day) | 312 | `today`: centered "今天" (Today); clicking jumps to and selects today | One click selects |
| `DatePicker mode="range"` | 312 | `action`: Clear + Confirm | First click sets the start, second sets the end (swapped automatically if earlier than the start), third starts over |
| `DatePicker picker="month"` | 280 | `none` | 4×3 month grid, one click selects |
| `DateRangePicker` | Trigger: 136×34 when empty, 220×34 with a value | Opens a `mode="range"` calendar | Same as the range calendar; takes effect after clicking "确定" |

The day view always has 6 rows, starting on Sunday. Dates from the previous / next month are shown in grey; clicking one switches to that month and selects it. Header buttons: « previous year · ‹ previous month · › next month · » next year; the month view only has ‹ › to switch years.

## 4 · API

### DatePicker

| Prop | Type | Default | Description |
|---|---|---|---|
| `picker` | `'date' \| 'month'` | `'date'` | Day view / month view; ranges only support the day view |
| `mode` | `'single' \| 'range'` | `'single'` | Single day / range |
| `value` | Single day `Date \| null`; range `[Date \| null, Date \| null]` | — | Controlled value |
| `defaultValue` | Same as above | — | Uncontrolled initial value |
| `onChange` | Single day `(date: Date) => void`; range `(range) => void` | — | Selection changed; for a range, it is `[start, null]` once the start is selected |
| `footer` | `'today' \| 'action' \| 'none'` | See section 3 | Footer type |
| `onConfirm` | Single day `(date \| null) => void`; range `(range) => void` | — | "确定" clicked (`action` footer) |
| `onClear` | `() => void` | — | "清除" clicked; the selection is cleared first |
| `defaultViewDate` | `Date` | The selected date, otherwise today | Which month is shown initially |
| `today` | `Date` | `new Date()` | Overrides "今天" (e.g. to use server time) |
| `className` / `style` | | | Applied to the calendar card |

### DateRangePicker

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `[Date, Date] \| null` | — | Controlled value; `null` means nothing selected |
| `defaultValue` | `[Date, Date] \| null` | `null` | Uncontrolled initial value |
| `onChange` | `(range: [Date, Date] \| null) => void` | — | Fires when "确定", "清除", or the clear button is clicked |
| `placeholder` | `ReactNode` | `'选择日期'` | Placeholder text when nothing is selected |
| `format` | `(date: Date) => string` | `YYYY-MM-DD` | Date display format |
| `allowClear` | `boolean` | `true` | Shows the clear button on hover when there is a value |
| `disabled` | `boolean` | `false` | 40% opacity, cannot be opened |
| `open` / `defaultOpen` / `onOpenChange` | | | Controls whether the calendar is open |
| `today` | `Date` | `new Date()` | Overrides "今天" in the calendar |
| `className` / `style` | | | Applied to the trigger |

## 5 · Size specs

**Calendar card**: background #242628, radius 8 on all four corners. Header height 48, horizontal padding 16, title 14/20 medium-bold #F2F2F2, page buttons 16×16 #AAAAAA (hover #F2F2F2), gap 8. Content area padding 16; weekday row 7×40, 14px #F4F5F7; date row gap 8.

**Date cell**: outer box 40×24, inner 24×24 radius 8, font size 12. Hover background #8894AE 10%; selected / start / end background #006AFF; today has a 1px #006AFF stroke; range band #51A2FF 8% with radius 8 on both ends; dates from other months #5C5C63.

**Month cell**: 64×24 radius 8, 14px #FFFFFF, 3 cells per row with gap 28, vertical padding 8. Hover #323638, selected #006AFF.

**Footer**: height 48, padding 6×16, 1px top stroke (today #242628 / action #323638). "今天" 14px #DEE2E8. Buttons min width 80, height 24, radius 8, gap 4: Clear #2D3036, Confirm #006AFF.

**DateRangePicker trigger**: height 34 · padding 0×12 · background #0B0D0E · radius 8 · font size 12/18. When empty (Figma `2038:3503`), width 136 (matching the default Filter type; grows automatically when the placeholder text is longer), calendar icon 14 · placeholder #8894AE · down arrow 14 #8894AE aligned right, gap 8. With a value, width 220, calendar icon 14 · start date · arrow 10 · end date #F2F2F2 · clear 14 (appears on hover), gap 7. No border at rest; on hover / keyboard focus the border is #51A2FF 50%, and when open #006AFF 80%. The calendar popover sits 4px below (flips above when there is not enough room below), radius 8.

## 6 · Don't

- For filtering a list by time period, use DateRangePicker; do not assemble two DatePickers yourself.
- Do not use the `today` footer on a range calendar. It has no "确定", so the user cannot submit.
- Do not add a footer to the month view.
