# Navigation

A floating menu card on the left side of the page that can switch between expanded (162 wide, icon + text) and collapsed (64 wide, icon only). Figma Left-Nav items.

## 1 · Import

```tsx
import { Navigation, NavDataIcon, NavStatsIcon, NavMembersIcon } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Navigation
  items={[
    { key: 'data', icon: <NavDataIcon />, label: '数据条目' },
    { key: 'stats', icon: <NavStatsIcon />, label: '任务统计' },
    { key: 'members', icon: <NavMembersIcon />, label: '成员配置' },
  ]}
  activeKey={menu}
  onChange={setMenu}
  style={{ height: 796 }}
/>
```

- Clicking a menu item switches to it directly; the blue bar does not slide. Which content is shown after switching is up to you, based on `activeKey`.
- The bottom button toggles expanded / collapsed. Use `defaultCollapsed` when you only want to remember the state; use `collapsed` + `onCollapsedChange` when it needs to stay in sync with something else.
- When collapsed, hovering a menu icon shows a Tooltip on the right with the menu name; its width follows the text.
- The card height is not fixed. Use `style={{ height }}` or place it in a flex layout to stretch it. The menu sits at the top and the collapse button sticks to the bottom.

## 3 · Menu item states

| State | Text / icon color | Other |
|---|---|---|
| Default | #8894AE | No background |
| Hover | #FFFFFF | No background |
| Selected | #FFFFFF | 2×24 blue bar on the left, gradient rgba(44,134,254,.8)→#006CFF, 4px glow |

Collapse button: #8894AE by default, #FFFFFF on hover. Right-aligned when expanded, centered when collapsed.

## 4 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `NavigationItem[]` | Required | `{ key: string; icon: ReactNode; label: ReactNode }` |
| `activeKey` | `string` | — | Controlled selected item |
| `defaultActiveKey` | `string` | First item | Uncontrolled initial value |
| `onChange` | `(key: string) => void` | — | Fires when another menu item is clicked |
| `collapsed` | `boolean` | — | Controlled collapsed state |
| `defaultCollapsed` | `boolean` | `false` | Uncontrolled initial collapsed state |
| `onCollapsedChange` | `(collapsed: boolean) => void` | — | Fires when the bottom button is clicked |
| `className` / `style` | | | Applied to the outer `<aside>` |

The selected item has `aria-current="page"`. When collapsed, a menu item's `aria-label` is the menu name (when `label` is a string).

Menu icons: `NavDataIcon` data entries · `NavStatsIcon` task statistics · `NavMembersIcon` member configuration · `NavWorkflowIcon` workflow · `NavImportIcon` import/export · `NavSettingsIcon` task settings.

## 5 · Size specs

- Card: expanded width 162 / collapsed width 64 · padding 12 12 8 · background #17191A · corner radius 16.
- Menu item: height 36 · padding 8×12 · corner radius 8 · font size 14/20 · icon 16×16, 8 between icon and text, 4 between menu items. Width 138 when expanded (full width); 40×36 with the icon centered when collapsed.
- Collapse button: height 36, icon 16×16.

## 6 · Don't

- Don't use more than 8 menu items; for more entries, consider grouping or moving them to tabs at the top of the Header.
- Every item needs an icon, so it can still be recognized when collapsed to icons only.
- Don't add a hover background to menu items; Figma specifies that hover only changes the text color.
