# ActionBar

A floating action bar that appears after multiple table rows are checked: the left side shows the selected count, the middle holds the batch action buttons, and the ✕ on the right clears the selection. Figma Action bar `2125:1016`.

## 1 · Import

```tsx
import { ActionBar } from '@molar/design-system';
```

## 2 · Usage

```tsx
{selectedKeys.length > 0 && (
  <ActionBar
    count={selectedKeys.length}
    actions={[
      { key: 'team', label: '分配团队', onClick: assignTeam },
      { key: 'export', label: '导出', onClick: exportRows },
    ]}
    onClose={() => setSelectedKeys([])}
  />
)}
```

ActionBar only draws the bar itself and does not decide its position. It is usually placed centered at the bottom of the table, positioned by the page itself, for example:

```tsx
<div style={{ position: 'sticky', bottom: 24, display: 'flex', justifyContent: 'center' }}>
  <ActionBar … />
</div>
```

## 3 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | — | Selected count, displayed as "{count} 条已选" ({count} selected) |
| `countText` | `ReactNode` | — | Replaces the default count text |
| `actions` | `ActionBarAction[]` | `[]` | `{ key, label, onClick?, disabled? }`; each renders as a Small Outline Button |
| `onClose` | `() => void` | — | Fires when ✕ is clicked, usually to clear the selection; if omitted, ✕ is not shown |
| `className` / `style` | | | Applied to the outer container |

The hover, pressed, and disabled states of the action buttons are exactly the same as [Button](../button/index.md) `variant="outline" size="small"`.

## 4 · Size specs

Padding 6×12 · gap 4 · background #242628 · radius 8 · shadow 0 4 8.3 rgba(49,53,62,.2) · count text 12/500 #51A2FF (no background) · ✕ 12×12 #AAAAAA.

## 5 · Don't

- Do not show ActionBar when no rows are selected.
- Use no more than 4 action buttons; put additional actions into a "更多" (More) dropdown.
- For dangerous actions such as delete, show a [Dialog](../dialog/index.md) confirmation after the click first.
