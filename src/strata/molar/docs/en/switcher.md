# Switcher

Switches between 2–4 options. The selected option has a dark block behind it, and the block slides when switching. Figma component set `2099:20390`; the Fill type of the Figma Tab component is also this component.

## 1 · Import

```tsx
import { Switcher } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Switcher options={['标注', '修订']} value={mode} onChange={setMode} />

<Switcher
  defaultValue="grid"
  options={[
    { value: 'list', icon: <ListIcon />, ariaLabel: '列表视图' },
    { value: 'grid', icon: <GridIcon />, ariaLabel: '网格视图' },
  ]}
/>

<Switcher options={[{ value: 'a', label: '全部' }, { value: 'b', label: '已归档', disabled: true }]} />
```

## 3 · Text or icon

| Type | Figma Type | Option size | Container padding | Where to use |
|---|---|---|---|---|
| Text | Text | Height 24, min width 80, padding 4×16 | 4 | Mode switches such as annotate/revise or fill/waterfall |
| Icon | Icon | 28×20, padding 4×8, icon 12 | 2 | View switches such as list/grid |

When every option has only an `icon` and no `label`, the icon sizes are used automatically. Write `ariaLabel` for icon options.

## 4 · States

| State | Appearance |
|---|---|
| Default | Text #8894AE, transparent background |
| Hover | Background #2D3036, text #F2F2F2 |
| Selected | Background #242628, text #F2F2F2 |
| Disabled | Text #F2F2F2@60%, not clickable |

## 5 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `Array<string \| SwitcherOption>` | — | A string is shorthand for `{ value, label }` |
| `value` | `string` | — | Controlled selected value |
| `defaultValue` | `string` | First option | Uncontrolled initial value |
| `onChange` | `(value: string) => void` | — | Fires when another option is selected |
| `animated` | `boolean` | `true` | Sliding animation of the selected block (0.22s) |
| `className` / `style` | | | Applied to the outer container |

`SwitcherOption`:

| Field | Type | Description |
|---|---|---|
| `value` | `string` | Unique value |
| `label` | `ReactNode` | Text |
| `icon` | `ReactNode` | Icon |
| `disabled` | `boolean` | Disables this option |
| `ariaLabel` | `string` | Screen reader name; required for icon options |

The outer element has `role="radiogroup"`, and each option has `role="radio"` and `aria-checked`.

## 6 · Size specs

Container background #101112, corner radius 8, 4 between options; option corner radius 8, font size 12 / line height 18.

## 7 · Don't

- With more than 4 options, use Tabs or a dropdown select instead.
- Don't use Switcher for "on/off"; use Toggle.
