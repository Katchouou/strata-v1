# Tabs

Switches between several sibling views; the selected item has a blue underline below it. The **Outline** type of the Figma Tab component `2102:8488`.

> The **Fill** (pill) type of Figma Tab is the same thing as Switcher; use [Switcher](../switcher/index.md).

## 1 · Import

```tsx
import { Tabs } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Tabs
  items={[
    { key: 'all', label: '全部' },
    { key: 'doing', label: '进行中' },
    { key: 'done', label: '已完成', disabled: true },
  ]}
  activeKey={tab}
  onChange={setTab}
/>
```

Tabs only handles the tab bar; which content is shown after switching is rendered by you based on `activeKey`.

## 3 · Tabs or Switcher

| Component | Appearance | Where to use |
|---|---|---|
| `Tabs` | Text + selected underline, no background | Switching large blocks of content in a page or panel |
| `Switcher` | Segmented buttons on a dark background | Switching how the same content is displayed, or filter conditions |

The "节点配置 / 团队配置" (Node configuration / Team configuration) at the top of the side panel uses a different style (14px + glowing blue bar), which is provided in the Side Panel component; don't build it with Tabs.

## 4 · States

| State | Text color | Underline |
|---|---|---|
| Default | #8894AE | — |
| Hover | #FFFFFF | — |
| Selected | #FFFFFF | 24×2 gradient rgba(44,135,255,.8)→#006CFF, centered |
| Disabled | #F2F2F2@60%, not clickable | — |

`animated` by default: when switching, the underline slides to the new position in 0.22s.

## 5 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `TabItem[]` | — | `{ key: string; label: ReactNode; disabled?: boolean }` |
| `activeKey` | `string` | — | Controlled selected item |
| `defaultActiveKey` | `string` | First enabled item | Uncontrolled initial value |
| `onChange` | `(key: string) => void` | — | Fires when another tab is clicked |
| `animated` | `boolean` | `true` | Underline sliding animation; when `false` it switches instantly and the underline's appearance is unchanged |
| `className` / `style` | | | Applied to the outer container |

The outer element has `role="tablist"`, and each tab has `role="tab"` and `aria-selected`.

## 6 · Size specs

Font size 12 / line height 20, 16 between tabs, 4 between text and underline.

## 7 · Don't

- With more than 6 tabs, consider grouping or switching to side navigation.
- Don't use Tabs as action buttons (clicking performs some action); they are only for switching views.
