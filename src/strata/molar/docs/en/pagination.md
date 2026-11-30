# Pagination

Moves between pages of multi-page data. There are two types: the default pagination below tables, and the in-tool frame bar. Figma Pagination `2200:40685`; the frame bar comes from the in-tool sample `2878:53162`.

## 1 · Import

```tsx
import { Pagination } from '@molar/design-system';
```

## 2 · Usage

Table pagination:

```tsx
<Pagination total={320} pageSize={10} current={page} onChange={setPage} />
```

In-tool frame bar:

```tsx
<Pagination type="frames" pageCount={frameCount} current={frame} onChange={setFrame} />
// The left/right arrows move one screen of 32 frames; only clicking a number triggers onChange
```

## 3 · Which to use

| `type` | Height | Page numbers | Jump input | Where to use |
|---|---|---|---|---|
| `default` (default) | 32 | 24×24, 14px, 10 shown at a time | Yes (can be turned off with `showJumper={false}`) | Tables, lists |
| `frames` | 24 | 18×18, 10px, all frames listed, scrolls horizontally | No | Viewing which frame you are on in an annotation tool |

Default pagination shows 10 page numbers at a time, with no ellipsis. The left/right arrows move to the previous 10 / next 10 page numbers and **do not change the current page**; only clicking a number or using the jump input changes the page (triggering `onChange`):

```
‹ [1] 2 3 4 5 6 7 8 9 10 ›       当前第 1 页,‹ 变灰
‹ 11 12 13 14 15 16 17 18 19 20 › 点 › 后,当前页仍是第 1 页
‹ 31 32 ›                         最后一组(共 32 页),› 变灰
```

When switching to a page outside the current group (via the jump input, or the parent component changing `current`), the group containing that page is shown automatically. With 10 pages or fewer, all page numbers are shown and both arrows are grayed out.

The jump input accepts digits only, jumps on Enter, and jumps to the first or last page when the value is out of range.

The frame bar shows `visibleCount` frames per screen (default 32); the rest scroll horizontally (trackpad horizontal swipe and mouse wheel both work). The left/right arrows move one screen (frames 1–32 → frames 33–64) without changing the current frame; only clicking a number changes the frame. When scrolled to the start or end, the corresponding arrow is grayed out. When the container is narrower than 32 frames, the number of frames per screen is calculated from the actual width. When the current frame changes while off-screen (such as during playback), the frame bar jumps to the screen that contains it.

## 4 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'default' \| 'frames'` | `'default'` | See section 3 |
| `total` | `number` | `0` | Total number of items; page count = ceil(total / pageSize) |
| `pageSize` | `number` | `10` | Items per page |
| `pageCount` | `number` | — | Sets the page count directly (such as the frame count); takes precedence over `total` |
| `current` | `number` | — | Controlled current page, starting from 1 |
| `defaultCurrent` | `number` | `1` | Uncontrolled initial page |
| `onChange` | `(page: number) => void` | — | Fires when the page changes |
| `showJumper` | `boolean` | `true` | Whether to show the jump input; only applies to `default` |
| `visibleCount` | `number` | `32` | Frames shown per screen in the frame bar; arrows move by screen; only applies to `frames` |
| `disabled` | `boolean` | `false` | Nothing is clickable |
| `className` / `style` | | | Applied to the outer container |

## 5 · Size specs

**default**: height 32 · padding 4 · gap 8 · background #0B0D0E · corner radius 8. Arrow buttons 24×24, arrows 16×16 #8894AE (1px stroke), 40% opacity when there is no previous 10 / next 10 page numbers. Page numbers 24×24 corner radius 8, unselected #8894AE, selected background rgba(100,107,120,.2) + text #F2F2F2, hover background rgba(100,107,120,.1). Jump input 80×24, background #17191A, corner radius 8, "请输入" (Please enter) 12/#AAAAAA + 14px dropdown arrow.

**frames**: height 24 · padding 3 · gap 6 · corner radius 6. Page numbers 18×18 corner radius 6, font size 10/line height 14, arrows 12×12. Colors are the same as default.

## 6 · Don't

- When there is only 1 page, you may hide the pagination.
- Don't add a jump input to the frame bar.
