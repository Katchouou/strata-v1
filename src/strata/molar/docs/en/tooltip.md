# Tooltip

Shows a short explanation when the mouse hovers over an element or keyboard focus lands on it. Figma Tooltip `2483:33699`.

## 1 · Import

```tsx
import { Tooltip } from '@molar/design-system';
```

## 2 · Usage

Wrap the trigger element in `<Tooltip>`:

```tsx
<Tooltip title="自动分配" content="按成员当前任务量,把新任务平均分给团队内的成员。">
  <Button variant="ghost" iconOnly icon={<CircleIcon />} aria-label="说明" />
</Tooltip>

<Tooltip content="仅正文的提示" placement="bottom" align="center">
  <span>悬停我</span>
</Tooltip>
```

The tooltip is rendered under `document.body`, so it is not clipped by a parent container's `overflow: hidden`.

## 3 · Position

`placement` determines which side of the trigger element the tooltip is on, and `align` determines where the arrow sits along that edge. The arrow always points at the center of the trigger element.

| `placement` | Tooltip position | Arrow edge | Figma Arrow Direction |
|---|---|---|---|
| `top` (default) | Above | Bottom edge | Below |
| `bottom` | Below | Top edge | Above |
| `left` | Left | Right edge | After |
| `right` | Right | Left edge | Before |

| `align` | When above / below | When left / right | Figma Arrow Position |
|---|---|---|---|
| `start` | Arrow on the left | Arrow at the top | Start |
| `center` | Centered | Centered | Center |
| `end` (default) | Arrow on the right | Arrow at the bottom | End |

When there is not enough space, it automatically switches to another alignment or flips to the opposite side, so the tooltip is fully shown inside the window.

## 4 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `content` | `ReactNode` | — | Body text, 12/400/line height 16 |
| `title` | `ReactNode` | — | Title, 14/600, optional |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | See the table above |
| `align` | `'start' \| 'center' \| 'end'` | `'end'` | See the table above |
| `open` | `boolean` | — | When passed, you control visibility; when not passed, it shows on hover / focus |
| `delay` | `number` | `100` | How many milliseconds of hovering before it shows |
| `fit` | `boolean` | `false` | Width follows the text (wraps only past 240); for short tooltips such as menu names |
| `children` | `ReactElement` | — | Trigger element; must be a single element |

While shown, the trigger element gets `aria-describedby`, so screen readers can read the tooltip content.

## 5 · Size specs

Fixed width 240 (with `fit`, follows the text, max 240) · padding 8/8/10/8 · 4 between title and body · background #2D3036 · 1px stroke #646B78@20% · corner radius 4 · shadow 0 0 2 rgba(0,0,0,.12) + 0 4 8 rgba(0,0,0,.14) · arrow 12×8, 16 from the end.

## 6 · Don't

- Don't put buttons, links, or other clickable content in the tooltip; it may already be closed by the time the mouse moves over it.
- Don't use it to show key information; touch devices have no hover.
- Keep the body within 3 lines; put longer explanations in the page.
