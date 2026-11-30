# Input / Textarea

Single-line text input. Figma component page `2061:4891` (Type × Size × State, 28 variants in total).

## 1 · Import

```tsx
import { Input, Textarea } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Input placeholder="请输入" />
<Input variant="fill" size="small" placeholder="请输入" />
<Input prefix={<CircleIcon />} suffix={<ChevronDownIcon />} placeholder="请选择" />
<Input allowClear defaultValue="已填写内容" />
<Input status="error" value={v} onChange={(e) => setV(e.target.value)} />
<Input disabled placeholder="请输入" />
<Textarea rows={3} placeholder="多行输入" />
```

For a label, required mark, or error text, put the Input inside a [Field](../field/index.md).

## 3 · Which variant to use

| variant | Figma Type | Appearance | Where to use it |
|---|---|---|---|
| `outline` | Outline | Background #101112 + 1px border; states are expressed by the border color | Default, most forms |
| `fill` | Fill | Background #242628, no border normally; on hover/focus a 10% highlight layer is added over the background; red stroke on error | Login page; inputs inside dark cards |

When placed inside `<Field type="login">` without `variant`, it automatically becomes `fill`.

## 4 · States

| State | How it is triggered | Outline | Fill |
|---|---|---|---|
| Default | — | Border #242628, placeholder #5C5C63 | No border, placeholder #AAAAAA |
| Hover | `:hover` | Border #51A2FF@50% | Highlight overlaid on the background |
| Focus / typing | `:focus-within` | Border #006AFF@80%, suffix icon brightens | Highlight overlaid on the background |
| Error | `status="error"` | Only the border is #D44D64; text/placeholder keep their original color | Only the border is #D44D64; text/placeholder keep their original color |
| Disabled | `disabled` | Overall opacity 0.4 | Same as left |

With `allowClear`, when the input has content, a round clear button is shown and `suffix` is hidden; clicking it clears the input, refocuses it, and fires `onChange` (with value `''`) and then `onClear`.

Static mockups can use `className="is-hover"`, `"is-active"`, or `"is-focus"` to pin a state.

## 5 · API

### Input

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'outline' \| 'fill'` | `'outline'` (`'fill'` inside `Field type="login"`) | Style, corresponds to Figma Type |
| `size` | `'large' \| 'small'` | `'large'` | Height 32 / font size 14; height 24 / font size 12 |
| `status` | `'default' \| 'error'` | `'default'` | Error style. Field's `error` does not set it automatically |
| `prefix` | `ReactNode` | — | Leading icon, 14×14, color #AAAAAA |
| `suffix` | `ReactNode` | — | Trailing icon, 14×14, color #5C5C63, #F2F2F2 when focused |
| `allowClear` | `boolean` | `false` | Shows a clear button when there is content (replaces `suffix`) |
| `value` | `string` | — | Controlled value |
| `defaultValue` | `string` | — | Uncontrolled initial value |
| `onChange` | `(e: ChangeEvent<HTMLInputElement>) => void` | — | Fires on input and on clear |
| `onClear` | `() => void` | — | Fires after the clear button is clicked |
| `disabled` | `boolean` | `false` | Overall opacity 0.4 |
| `className` / `style` | | | Applied to the outer box (use `style={{ width: 400 }}` to set a fixed width) |

All other native `<input>` attributes (`placeholder`, `maxLength`, `name`, `type`, `onBlur`, etc.) are passed through to the inner input. `ref` points to the inner `<input>`.

### Textarea

All attributes of the native `<textarea>`, default `rows={3}`. Outline style only. `ref` points to the `<textarea>`.

## 6 · Size specs

| | large | small |
|---|---|---|
| Height | 32 | 24 |
| Font size / line height | 14 / 20 | 12 / 18 |
| Padding | 6 × 12 | 6 × 12 |
| Icon-to-text gap | 6 | 6 |
| Radius | 8 | 8 |
| Width | Fills the parent container by default, min 80, max 800 | Same as left |

## 7 · Don't

- Display errors according to the [approved rules](../../../references/audit/input-state-rules.md): if a persistent hint is related to the error, the hint turns red; if unrelated, the hint keeps its original color; with no hint, an empty value gets only a red stroke; content errors with no hint use a Tooltip, and no error line is added below. Neither the input text nor the placeholder text is colored red.
- Do not change colors or borders with `style`. If a new style is needed, add the variant in Figma first.
- Do not fake a dropdown select with an Input plus an arrow; use the Select component (provided in a later batch).
