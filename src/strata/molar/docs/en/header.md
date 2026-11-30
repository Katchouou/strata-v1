# Header

A floating card at the very top of the page: Logo + divider + top tabs on the left, icon buttons and the avatar on the right. Figma Header `2103:10080`.

This directory exports two components:

| Component | What it is |
|---|---|
| `Header` | The top navigation bar itself |
| `Avatar` | 28×28 round avatar on the right |

## 1 · Import

```tsx
import { Header, Avatar, IconButton, SettingsIcon, BellIcon } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Header
  items={[
    { key: 'workbench', label: '工作台' },
    { key: 'tasks', label: '任务中心' },
    { key: 'team', label: '团队中心' },
  ]}
  activeKey={page}
  onChange={setPage}
  extra={
    <>
      <IconButton variant="default" icon={<SettingsIcon />} aria-label="设置" style={{ color: '#979797' }} />
      <IconButton variant="default" icon={<BellIcon />} aria-label="通知" />
      <Avatar src={user.avatar} alt={user.name} />
    </>
  }
/>
```

Header only handles the tab bar; which page is shown after switching is up to you, based on `activeKey`. Clicking a tab switches directly, and the blue bar does not slide.

When `items` is not passed, only the Logo is shown, and the divider is hidden as well.

## 3 · Top tab states

| State | Text color | Blue bar |
|---|---|---|
| Default | #8894AE | — |
| Hover | #F2F2F2 | — |
| Selected | #FFFFFF | 24×2 gradient rgba(44,134,254,.8)→#006CFF, with a 6px glow, centered at the bottom |
| Disabled | #F2F2F2@60%, not clickable | — |

## 4 · API

### Header

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `HeaderItem[]` | — | `{ key: string; label: ReactNode; disabled?: boolean }` |
| `activeKey` | `string` | — | Controlled selected item |
| `defaultActiveKey` | `string` | First available item | Uncontrolled initial value |
| `onChange` | `(key: string) => void` | — | Fires when another tab is clicked |
| `logo` | `ReactNode` | Molar icon + wordmark | Logo on the left |
| `extra` | `ReactNode` | — | Content on the right, gap 8 |
| `className` / `style` | | | Applied to the outer `<header>`; set the width with `style` |

The tab bar has `role="tablist"`, and each tab has `role="tab"` and `aria-selected`.

### Avatar

| Prop | Type | Default | Description |
|---|---|---|---|
| `src` | `string` | — | Avatar image; when omitted, an empty #2D3036 circle is shown |
| `alt` | `string` | `''` | Image alt text |
| `children` | `ReactNode` | — | Content inside the circle when there is no image, such as the first character of the name |

## 5 · Size specs

- Bar: height 52 · padding 12×20 · background #17191A · radius 16.
- Left side: gap of 16 between Logo / divider / tabs. Logo icon 24×24, wordmark height 10, gap of 8 between them. Divider 1×12 #6C6C6C.
- Top tabs: height 32 · padding 6×12 · radius 8 · font size 14/20, tab gap 8.
- Right side: gap 8. Icon buttons 24×24; avatar 28×28, 0.5px stroke #3C4249@53%.

## 6 · Don't

- Top tabs are for switching top-level pages; use no more than 5. Put second-level pages into the left-side Navigation.
- Do not replace the Header's tabs with `Tabs`; the two differ in font size and selected style.
- For icon buttons on the right, use `IconButton variant="default"`, not `Button`.
