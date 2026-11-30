# Button

Triggers an action. Figma component set `2002:2669` (Type × Style × State × Size + boolean Icon / Chevron); `brandText` comes from component `2102:7617`.

## 1 · Import

```tsx
import { Button } from '@molar/design-system';
import '@molar/design-system/style.css';
```

## 2 · Usage

```tsx
<Button variant="primary" icon={<PlusIcon />}>新建任务</Button>
<Button variant="outline" size="small">分配团队</Button>
<Button variant="ghost" size="small">取消</Button>
<Button variant="subtle" iconOnly icon={<BellIcon />} aria-label="通知" />
<Button variant="brandText" icon={<PlusIcon />}>添加团队</Button>
<Button variant="secondary" chevron>更多操作</Button>
<Button variant="primary" disabled>提交</Button>
```

## 3 · Which variant to use

| variant | Figma Style | Where to use it |
|---|---|---|
| `primary` | Primary | The single primary action on a page or in a dialog: create, submit, confirm |
| `secondary` | Secondary | Default button, secondary actions |
| `outline` | Outline | Secondary actions placed alongside the primary action; buttons in the batch action bar |
| `ghost` | Transparency | Low-emphasis text buttons: cancel, back |
| `subtle` | Subtle Grey | Icon-only button with no background; a grey background appears on hover |
| `iconFill` | Icon fill | Icon-only button with a permanent grey background |
| `brandText` | — | Blue text button, used for inline additions such as "添加团队" (Add team) and "新建任务" (New task) |

Use `subtle` and `iconFill` together with `iconOnly`.

## 4 · States

- hover / pressed take effect automatically via `:hover` / `:active`. For static mockups, add `className="is-hover"` or `"is-pressed"` to pin that state.
- `disabled`: the whole button has opacity 0.4, does not respond to clicks, and does not change color.

## 5 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'subtle' \| 'ghost' \| 'iconFill' \| 'brandText'` | `'secondary'` | Visual style; names correspond to Figma Style |
| `size` | `'large' \| 'medium' \| 'small' \| 'mini'` | `'large'` | Height 32 / 28 / 24 / 16px; `mini` is only for `iconOnly` |
| `icon` | `ReactNode` | — | Leading icon, placed in a 16×16 cell |
| `iconOnly` | `boolean` | `false` | Square icon-only button, width equals height; `children` is not rendered in this case, so pass `aria-label` |
| `chevron` | `boolean` | `false` | Trailing dropdown arrow |
| `disabled` | `boolean` | `false` | Opacity 0.4, does not trigger `onClick` |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native `type` |
| `onClick` | `(e: MouseEvent<HTMLButtonElement>) => void` | — | Not triggered when `disabled` |
| `children` | `ReactNode` | — | Button text |
| `className` | `string` | — | Additional class name |

All other native `<button>` attributes (`aria-*`, `data-*`, `title`, `form`, etc.) are passed through directly. `ref` points to the `<button>` element.

## 6 · Size specs

| | Value |
|---|---|
| Height | large 32 · medium 28 · small 24 · mini 16 |
| Min width | 80 (`iconOnly` has no min width) |
| Padding | 6 × 12 |
| Radius | 8 |
| Icon-to-text gap | 8 |
| Font size | 12 / line height 18 / weight 400 |
| Inner shadow | `inset 0 -2px 13.4px -2px rgba(14,56,88,.17)`; `outline`, `ghost`, `subtle`, `brandText` have none (the last three are fully transparent by default, with no background) |

## 7 · Don't

- Do not pass text to an `iconOnly` button; the text will not display. Use `aria-label` or `title` instead.
- Put only one `primary` in an area.
- Do not override colors with `style`. If a new style is needed, add it in Figma first, then add a variant.
