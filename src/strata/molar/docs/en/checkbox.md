# Checkbox / Radio

Figma component set `2035:3575` (Style × Status × State). When Style is Standard it is a Checkbox; when it is Circular it is a Radio.

## 1 · Import

```tsx
import { Checkbox, Radio } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Checkbox defaultChecked>标注</Checkbox>
<Checkbox checked={all} indeterminate={some && !all} onChange={(e) => setAll(e.target.checked)}>全选</Checkbox>
<Checkbox disabled>不可选</Checkbox>

<Radio name="mode" value="a" defaultChecked>选项 A</Radio>
<Radio name="mode" value="b">选项 B</Radio>
```

Radios in the same group use the same `name`, and the browser automatically ensures only one is selected.

## 3 · Which one to use

| Component | Figma Style | Where to use it |
|---|---|---|
| `Checkbox` | Standard (square) | Multiple selection allowed: nodes that can be sent back to, table row selection, filter options |
| `Checkbox indeterminate` | Standard + Indeterminate | The "全选" (Select all) box when only some items are selected |
| `Radio` | Circular (round) | Only one of several options can be selected |

## 4 · States

| State | Checkbox | Radio |
|---|---|---|
| Unchecked | 1px border #5C5C63 | Same as left |
| Pressed | Border #51A2FF | Same as left |
| Checked | Background #006AFF@80% + white check mark | Border #006AFF@80% + center dot #51A2FF |
| Hover when checked | Background #006AFF | Border #51A2FF |
| Indeterminate | Background #006AFF@80% + white horizontal line | — |
| Disabled | Overall opacity 0.4 | Same as left |

Static mockups can use `className="is-hover"` or `"is-pressed"` to pin a state.

## 5 · API

### Checkbox

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | — | Controlled checked state |
| `defaultChecked` | `boolean` | — | Uncontrolled initial value |
| `indeterminate` | `boolean` | `false` | Indeterminate. Only changes the appearance, not the value of `checked` |
| `onChange` | `(e: ChangeEvent<HTMLInputElement>) => void` | — | Use `e.target.checked` to get the new value |
| `disabled` | `boolean` | `false` | Opacity 0.4, not clickable |
| `children` | `ReactNode` | — | Option text, 12px #AAAAAA, gap of 6 from the box |
| `className` / `style` | | | Applied to the outer `<label>` |

### Radio

`checked`, `defaultChecked`, `onChange`, `disabled`, `children`, `className`, `style` are the same as above, plus `name` and `value` for grouping.

All other native `<input>` attributes are passed through. `ref` points to the inner `<input>`.

## 6 · Size specs

Box 14×14 (including the 1px border); Checkbox radius 4, Radio is a perfect circle; check mark 8×6, horizontal line 8×2, dot 6×6.

## 7 · Don't

- When there is only a single on/off option, use Toggle, not a single Checkbox.
- When there are more than 5 options and only one can be selected, use a dropdown select instead.
