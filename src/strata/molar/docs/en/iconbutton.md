# IconButton

A small button with only an icon and no text, used in the table "操作" (Actions) column, toolbars, and the right side of the page header.

## 1 · Import

```tsx
import { IconButton, MoreIcon, BellIcon } from '@molar/design-system';
```

## 2 · Usage

```tsx
<IconButton icon={<MoreIcon />} aria-label="更多" onClick={openMenu} />
<IconButton variant="default" icon={<BellIcon />} aria-label="通知" />
```

## 3 · Which variant to use

| `variant` | class | Difference | Where to use it |
|---|---|---|---|
| `subtle` (default) | `.m-iconbtn` | Changes color immediately on hover | Table action column, toolbars |
| `default` | `.m-iconbtn--default` | Has a .12s transition on hover | Icons on the right side of the page header |

Both look the same: #AAAAAA with no background at rest; on hover the background is rgba(136,148,174,.1) and the icon turns #F2F2F2.

When you need a button with text or the primary color, use `Button` with `iconOnly`.

## 4 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `icon` | `ReactNode` | Required | 16×16 icon, such as `<MoreIcon />` |
| `aria-label` | `string` | Required | Screen reader text; required because the button has no visible text |
| `variant` | `'subtle' \| 'default'` | `'subtle'` | See section 3 |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native `type` |
| Others | `ButtonHTMLAttributes` | | `onClick`, `disabled`, etc. are passed through directly |

## 5 · Size specs

24×24 · radius 8 · icon 16×16.

## 6 · Don't

- Do not omit `aria-label`.
- Do not use icons larger than 16×16.
