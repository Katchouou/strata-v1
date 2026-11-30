# Dialog

A modal window that pops up over the page when the user needs to confirm or handle something. Figma Dialog `2125:2019`.

## 1 · Import

```tsx
import { Dialog } from '@molar/design-system';
```

## 2 · Usage

```tsx
const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>离开</Button>

<Dialog
  open={open}
  onClose={() => setOpen(false)}
  status="warning"
  title="确认离开当前页面？"
  cancelText="留在此页"
  okText="离开"
  onOk={leave}
>
  当前页面有未保存的修改，直接离开将丢失这些更改。
</Dialog>
```

Content panel type (`size="large"`), with the content placed in a #17191A panel:

```tsx
<Dialog open={open} onClose={close} size="large" title="分配团队" subtitle="仅显示当前任务可用团队" onOk={save}>
  <TeamList />
</Dialog>
```

Custom footer buttons, or pass `footer={null}` for no footer:

```tsx
<Dialog open={open} onClose={close} title="导出" footer={<Button variant="primary" onClick={exportAll}>导出全部</Button>}>
  …
</Dialog>
```

The 「分享此任务」 (Share this task) panel next to a button (Figma `1710:64578`): use the public `ShareDropdown`. It comes with its own Large shell (480px), small title, and dividers; on wide screens it stays 480px, and on narrow screens it follows the Dialog's viewport width limit. Do not wrap it in another `Dropdown`. The team, permissions, and link are provided by the page; call `close()` after a successful copy, and on failure keep the panel open and show a hint.

```tsx
<ShareDropdown team={teamName} note={shareNote} options={permissions} permission={permission}
  onPermissionChange={setPermission} onCopyLink={handleCopyLink}>
  <IconButton icon={<ShareIcon />} aria-label="分享" />
</ShareDropdown>
```

Box-type controls in a dialog, such as inputs and Select, fill the content area width by default (FILL in Figma), so no width is needed; pass `style={{ width }}` only when the design has a fixed width.

## 3 · Which one to use

Multi-field forms such as creating a task or editing explicitly use `size="large"`; plain hints, reminders, or secondary confirmations use `size="small"`. The primary button itself does not determine the dialog variant.

| `size` | Figma | Width | Content area | Where to use it |
|---|---|---|---|---|
| `small` (default) | Dialog Small | 560 | 14px text, vertical padding 32 | Secondary confirmations, hints |
| `large` | Dialog Large | 480 | #17191A rounded panel, min height 220 | Scenarios that need content, such as selecting a team or a member list |

`titleSize` corresponds to the Figma title component (Component 21): `large` (default) 16/24 bold 600, `small` 12/18 regular, used for panels opened by clicking a button, such as 「分享此任务」.

`status` adds a 20×20 status icon before the title (Figma Status component): `warning` #FFA314, `error` #D44D64, `success` #51A2FF. Use `error` for dangerous actions (delete, remove), and `warning` for leaving a page with unsaved changes.

**Dividers are hidden by default.** For dialogs that pop up in the center of the screen, both `small` and `large` (including those with a content panel) do **not show** the two dividers below the title and above the buttons. Do not add `showDividers` just because the content is a panel.

Turn on `showDividers` only in a few special cases: when the dialog size changes, or when it is used as a panel opened from a button / dropdown, for example the "分享此任务" panel (Figma `1710:64578` / `2991:58405`, together with `titleSize="small"`). Dividers are 1px #323638, inset 20 on the left and right.

**Dropdowns in a dialog automatically use the dark menu.** For a `Select` / `Dropdown` placed in a dialog, the menu that opens is dark Regular by default (#0B0D0E, Figma `3143:6997`), distinguishing it from the #242628 dialog, so there is no need to pass `dark` manually. See section 3 of [Dropdown](../dropdown/index.md) for details.

## 4 · Ways to close

| Action | Closes? | Control |
|---|---|---|
| Click ✕ in the top-right corner | Closes | Triggers `onClose` |
| Click the cancel button in the default footer | Closes | Triggers `onClose` |
| Press Esc | Closes | `closeOnEsc`, default `true` |
| Click the mask | **Does not close** | `maskClosable`, default `false`, to prevent losing content through accidental clicks |

When open, the page cannot scroll, keyboard focus moves into the dialog, and Tab cycles only within the dialog; after closing, focus returns to the button that opened it.

## 5 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | Whether it is shown |
| `onClose` | `() => void` | — | Fires on ✕ / cancel / Esc; set `open` to `false` here |
| `title` | `ReactNode` | — | Title |
| `titleSize` | `'large' \| 'small'` | `'large'` | Title size: 16/600 or 12/400 |
| `subtitle` | `ReactNode` | — | 12px grey description below the title |
| `status` | `'warning' \| 'error' \| 'success'` | — | Status icon before the title |
| `size` | `'small' \| 'large'` | `'small'` | See section 3 |
| `showDividers` | `boolean` | `false` | Shows dividers below the title and above the buttons. Do not use on centered dialogs; only for specially sized panels opened from a button / dropdown |
| `footer` | `ReactNode \| null` | Cancel + Confirm | Custom footer; `null` shows no footer |
| `okText` | `ReactNode` | `'确定'` | Text of the primary button in the default footer |
| `cancelText` | `ReactNode` | `'取消'` | Text of the secondary button in the default footer |
| `onOk` | `() => void` | — | Click on the primary button in the default footer |
| `closeOnEsc` | `boolean` | `true` | |
| `maskClosable` | `boolean` | `false` | |
| `children` | `ReactNode` | — | Content |
| `className` / `style` | | | Applied to the dialog card |

## 6 · Size specs

Card background #242628 · radius 8 · shadow 0 8 8.3 rgba(16,17,18,.22) · mask rgba(0,0,0,.5).
Title area padding: Small 20/20/12/20, Large 20/20/8/20 (Figma 2161:24537); gap of 12 between icon and title, ✕ 16×16 #F2F2F2. Footer padding 12/20/20, buttons right-aligned, gap 12. Small total height 204 (title 56 + content 84 + footer 64); Large total height 382 (title 74 + content 244 + footer 64). 分享此任务 is about 480 × 218 (title 46 + divider + content + divider + footer 56).

## 7 · Don't

- Do not use Dialog to show the result of an action ("保存成功" (Saved successfully)); use [toast](../toast/index.md).
- Do not open a dialog from within a dialog.
- Do not add `showDividers` to centered dialogs, including `size="large"`.
- The footer has at most two buttons, with the primary button on the right.
