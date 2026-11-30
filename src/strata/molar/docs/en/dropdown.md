# Dropdown / Select

A menu that pops up below the trigger after it is clicked. Figma Dropdown Items `2102:7633`, usage example `2099:18794`.

This directory exports three components:

| Component | What it is | When to use it |
|---|---|---|
| `Select` | An input-style selector + menu | Selecting one or more values in a form |
| `Dropdown` | Attaches a popover to any trigger (Button, Filter…) | Action menus, filter menus, custom panels |
| `Menu` | The menu itself, without a popover | When the menu needs to be drawn directly on the page; usually not used directly |

Common popover behavior: clicking outside or pressing Esc closes it; when opened, focus moves into the menu (into the search box if there is a search row), ↑↓ move the highlight, Enter selects; after closing, focus returns to the trigger. The popover is 4px from the trigger and prefers to sit below it (see "Popup position" in section 5).

## 1 · Import

```tsx
import { Select, Dropdown, Menu, Button, type MenuItem } from '@molar/design-system';
```

## 2 · Usage

Single select:

```tsx
<Select
  style={{ width: 240 }}
  placeholder="请选择状态"
  options={[
    { value: 'active', label: '进行中' },
    { value: 'paused', label: '已暂停' },
    { value: 'ended', label: '已结束', disabled: true },
  ]}
  value={status}
  onChange={(v) => setStatus(v)}
/>
```

Multiple select (the menu does not close on selection, and the trigger joins the selected items with "、"):

```tsx
<Select multiple options={STATUS} value={statuses} onChange={setStatuses} />
```

With search and groups (group titles can be clicked to collapse):

```tsx
<Select
  search
  options={[
    { label: '标注组', options: [{ value: 'u1', label: '帕梅拉' }, { value: 'u2', label: '张三' }] },
    { label: '审核组', options: [{ value: 'u3', label: '李四' }] },
  ]}
/>
```

Action menu:

```tsx
<Dropdown
  menu={{
    items: [
      { key: 'edit', label: '编辑' },
      { key: 'copy', label: '复制' },
      { key: 'archive', label: '归档' },
      { key: 'delete', label: '删除', disabled: true },
    ],
    onItemClick: (key) => handle(key),
  }}
>
  <Button chevron>更多操作</Button>
</Dropdown>
```

Custom panel (pass a function to `panel` to get `close`):

```tsx
<Dropdown panel={({ close }) => <FilterPanel {...props} onApply={(rows) => { apply(rows); close(); }} />}>
  <Filter type="multi" />
</Dropdown>
```

## 3 · Menu item types and modes

`items` can contain four kinds of items:

| Item | Syntax | Style |
|---|---|---|
| Option | `{ key, label, icon?, indent?, disabled? }` | Height 32, #AAAAAA at rest, hover background rgba(136,148,174,.1) + #F2F2F2, disabled #5C5C63 |
| Group | `{ type: 'group', key, label, children: [...] }` | Group title height 24, #8894AE, click to collapse / expand |
| Divider | `{ type: 'divider' }` | 1px #242628 (#323638 in the Fill panel), 4px above and below. Only used in Outline / Fill panels (e.g. between 「+ 新建任务」 (+ New task) and the groups); the Regular action menu (Figma 2940:57995) is a continuous column of options with 2px row spacing and no dividers |
| Text button | `{ type: 'action', key, label, onClick }` | Height 28, #51A2FF, with a plus icon by default, such as "+ 新建任务"; does not take part in selection |

`mode` determines how selection is displayed:

| `mode` | Figma | Selection display | After selecting |
|---|---|---|---|
| `none` (Dropdown default) | Regular | None | Closes |
| `single` | Single | Check mark on the right | Closes |
| `multiple` | Multi | Checkbox on the left | Does not close |

**Width**: `Select` is a box-type control and fills its parent container by default (dialog content area, form item, panel), just like an input; when the design has a fixed width, use `style={{ width }}`. A `Dropdown` menu triggered by a button uses its own default width.

`search`: `true` or `'outline'` gives the Outline panel (container background and stroke #0B0D0E, divider #242628); `'fill'` gives the Fill panel (container #242628, divider #323638). The search row is the `Search` component and its states match it: Outline has no border at rest, hover border #51A2FF@50%, on focus / while typing border #006AFF@80% and magnifier #F2F2F2, and a clear button appears when there is content; in the Fill panel it is Search Fill (#17191A, no border), and on hover the icon and placeholder text turn #F2F2F2. When nothing matches, "无匹配结果" (No matching results) is shown.

### Which background to use: Regular or dark Regular

Menus without a search row come in two backgrounds. The menu item styles are exactly the same; only the container color differs:

| | Figma | Container background and stroke | When to use it |
|---|---|---|---|
| Regular (default) | `2940:57995` | #242628 | The trigger is on the page (toolbar, form, list) |
| Dark Regular (`dark`) | `3143:6997` | #0B0D0E | The trigger is inside a popover panel, such as a dialog or the Filter Group panel. These panels are themselves around #242628, so a normal Regular menu would blend into the panel and be hard to tell apart |

How to decide: when the menu pops up, is the thing directly behind it a panel in the #242628 range? If so, use `dark`.

Places that are already dark by default, where you do not need to add it manually:

- All Select / Dropdown menus inside `Dialog`. Pass `dark={false}` if you do not want dark.
- The two dropdowns in FilterPanel.

Dropdowns in the side panel (SidePanel), such as 「问题类型」 (Issue type), keep the normal Regular.

Add it manually in other panels when needed:

```tsx
<Select dark options={STATUS} />
<Dropdown menu={{ items, dark: true }}>…</Dropdown>
```

`dark` only applies to menus without a search row; with a search row, use `search="outline"` (which is already #0B0D0E).

### Width rules

- Triggered by a **button** (Button, Filter, icon button): the menu uses its own default width, sized to its content, min 180; when a fixed width is needed, set it with `menu.style`.
- Triggered by a **box** (Select, Input, the select box in FilterPanel, and similar input-style triggers): the menu should match the trigger box width; add `matchWidth` to Dropdown. When matching width, the 180 min width does not apply, and the menu is as wide as the box. `Select` has this built in.

## 4 · API

### Select

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `Array<SelectOption \| SelectOptionGroup>` | Required | Options or groups |
| `multiple` | `boolean` | `false` | Multiple select |
| `value` | Single `string \| number \| null`; multiple `Array<string \| number>` | — | Controlled value |
| `defaultValue` | Same as above | — | Uncontrolled initial value |
| `onChange` | Single `(value, option) => void`; multiple `(values, options) => void` | — | Selection changed |
| `placeholder` | `ReactNode` | `'请选择'` | Placeholder text |
| `search` | `boolean \| 'outline' \| 'fill'` | `false` | Search row at the top of the menu |
| `searchPlaceholder` | `string` | `'搜索任务 ID、名称或创建人'` | Search placeholder |
| `maxHeight` | `number` | `320` | The menu scrolls when taller than this |
| `dark` | `boolean` | `true` inside Dialog, `false` elsewhere | Dark Regular menu (#0B0D0E), see section 3 |
| `disabled` | `boolean` | `false` | Disabled |
| `open` / `defaultOpen` / `onOpenChange` | | | Controls whether the menu is open |
| `className` / `style` | | | Applied to the trigger; width defaults to 100%, set it with `style={{ width }}`. The menu matches the trigger width |

`SelectOption` = `{ value: string | number; label: ReactNode; searchText?: string; disabled?: boolean }`. When `label` is not a string, use `searchText` to provide the search text.
`SelectOptionGroup` = `{ label: ReactNode; options: SelectOption[] }`.

### Dropdown

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactElement` | Required | The trigger; receives `aria-expanded` when open. It can be an `Input` (whose root is a `<label>`); clicking the icon or blank space inside the box toggles only once, the same as clicking the text |
| `menu` | `MenuProps` | — | Menu content, see the table below |
| `panel` | `ReactNode \| ({ close }) => ReactNode` | — | Custom popover content, replaces `menu` |
| `open` / `defaultOpen` / `onOpenChange` | | | Controls open state |
| `align` | `'start' \| 'end'` | `'start'` | Aligns the popover to the left or right edge of the trigger |
| `matchWidth` | `boolean` | `false` | Popover matches the trigger width (turn on for box triggers, see "Width rules" in section 3) |
| `closeOnSelect` | `boolean` | `false` in `multiple` mode, `true` otherwise | Whether it closes after an option is clicked |
| `disabled` | `boolean` | `false` | Does not open |
| `panelClassName` / `panelStyle` | | | Applied to the popover |

### Menu

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `MenuItem[]` | Required | See section 3 |
| `mode` | `'none' \| 'single' \| 'multiple'` | `'none'` | See section 3 |
| `selectedKeys` / `defaultSelectedKeys` | `Key[]` | — | Selected items; single select takes the first one |
| `onSelectionChange` | `(keys: Key[]) => void` | — | Selection changed (single / multiple) |
| `onItemClick` | `(key, item) => void` | — | Fires on every option click, in any mode |
| `search` | `boolean \| 'outline' \| 'fill'` | `false` | Search row |
| `searchPlaceholder` | `string` | `'搜索任务 ID、名称或创建人'` | Search placeholder |
| `emptyText` | `ReactNode` | `'无匹配结果'` | Shown when the search has no results |
| `maxHeight` | `number` | — | Scrolls when taller than this |
| `dark` | `boolean` | `true` inside Dialog, `false` elsewhere | Dark Regular (#0B0D0E); only applies to menus without a search row |

## 5 · Size specs

**Select trigger**: height 32 · padding 6×12 · background #101112 · border #242628 · radius 8 · font size 12. Hover border #51A2FF 50%, when open #006AFF 80%, arrow 16×16 #8894AE rotated 180°. Placeholder #5C5C63.

**Menu**: padding 4 · item gap 2 · radius 8 · 1px inner stroke · no shadow · min width 180 (equal to the trigger box width with `matchWidth`). Regular / Fill container background and stroke #242628, dark Regular / Outline container background and stroke #0B0D0E. In Figma, the Regular and dark Regular examples are 160 wide.

**Popup position**: by default 4px below the trigger. When the full menu does not fit below, as long as more than 160px remain, the menu stays below, shortens its height, and scrolls internally (the search row stays fixed); only with less than 160px does it flip above. Option height 32 · padding 8×12 · radius 8 · icon-to-text gap 10; second-level indent left padding 32. Search row height 32, magnifier 14×14.

## 6 · Don't

- To select a value in a form, use Select; do not assemble Dropdown + Button yourself.
- For action menus (edit, delete), use Dropdown's `none` mode; do not show check marks.
- For "+ 新建" (+ New) in a menu, use an `action` item, not a normal option.
- Do not mix `single` and `multiple` in the same menu.
- For dropdowns inside panels such as dialogs and Filter Group, do not use the default Regular, which blends with the panel color; use `dark` (Dialog and FilterPanel handle this automatically). Do not use `dark` for dropdowns on the page or in side panels.
- Do not use a fixed width for box-triggered menus; use `matchWidth` to match the box width. Do not use `matchWidth` for button-triggered menus.
