# Table

Displays data in rows and columns; headers can be sortable and filterable. Figma Table `2808:39568`, sample `2795:38901`.

## 1 · Import

```tsx
import { Table, Label, IconButton, MoreIcon, type TableColumn } from '@molar/design-system';
```

## 2 · Usage

```tsx
interface Task { id: string; name: string; status: 'active' | 'paused'; count: number }

const columns: TableColumn<Task>[] = [
  { key: 'name', title: '任务名称', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name, 'zh') },
  { key: 'status', title: '状态', render: (r) => <Label type="node-status" status={r.status} /> },
  { key: 'count', title: '数据量', type: 'number', sorter: (a, b) => a.count - b.count,
    render: (r) => r.count.toLocaleString('en-US') },
  { key: 'actions', title: '操作', type: 'actions', width: 80,
    render: () => <IconButton icon={<MoreIcon />} aria-label="更多" /> },
];

<Table columns={columns} dataSource={tasks} rowKey="id" />
```

Server-side sorting: `sorter: true`, and fetch the data again in `onSortChange`.

```tsx
<Table columns={columns} dataSource={page} rowKey="id"
  sort={sort} onSortChange={(key, order) => setSort(order ? { key, order } : null)} />
```

For filter menus, prefer the column's `filterMenu`. The table uses the real filter icon as the Dropdown anchor and handles positioning the popover when scrolling and when the window changes; the page only handles the filter values and the data.

```tsx
const columns: TableColumn<Task>[] = [
  {
    key: 'status',
    title: '状态',
    filterMenu: {
      mode: 'single',
      items: [{ key: 'all', label: '全部' }, ...STATUS_OPTIONS],
      selectedKeys: [status ?? 'all'],
      onSelectionChange: ([key]) => setStatus(key === 'all' ? null : String(key)),
    },
    render: (r) => <Label type="node-status" status={r.status} />,
  },
];

<Table columns={columns} dataSource={status ? tasks.filter((task) => task.status === status) : tasks}
  rowKey="id" filteredKeys={status ? ['status'] : []} />
```

`onFilterClick` is only for custom panels that `filterMenu` cannot express. In that case you must use `e.currentTarget` from the callback as the real anchor; don't rebuild the filter popover using the header `th` or page-level `position: fixed`.

## 3 · Column type and alignment

An empty table uses Table's built-in Figma paper-box illustration (`1384:60610`) and keeps the header. Text appears only when you pass an `emptyText` that matches the request (for example “暂无任务”, No tasks); without it only the illustration shows. The remaining height the table frame is given is used for centring; don't fix the page height. Pass `emptyText={false}` while loading or when the page already has its own empty state. A non-empty table doesn't render the illustration.

Alignment rules: **header text is left-aligned, sort / filter icons are on the right**; **cell content is left-aligned** (numbers too). The only exception is an “操作” (Actions) column made up entirely of icon buttons: both the header text and the buttons are **centered**.

| `type` | Header | Cell | Where to use |
|---|---|---|---|
| `text` (default) | Left, icons on the right | Left | Text, labels |
| `number` | Left, icons on the right | Left, numbers in the Inter font | Quantities, amounts |
| `actions` | Centered | Centered, no wrapping | Actions columns containing only IconButtons |

Sort click order: none → ascending → descending → none. Only one column is sorted at a time. Hovering alone does not change color. While the filter menu is open, that column's header text and filter icon turn #51A2FF; this does not mean a filter has been applied. When the menu closes, the column name returns to default, and only columns that still have filter conditions keep the blue filter icon. The menu is horizontally aligned with the icon's right edge; when it opens downward it is 4px below the bottom of the whole header row, and when it flips upward for lack of space it is 4px above the top of the header.

## 4 · API

### Table

| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `TableColumn<T>[]` | Required | Column definitions; see the table below |
| `dataSource` | `T[]` | Required | Row data |
| `rowKey` | `keyof T \| (record: T) => Key` | Required | Unique id of a row |
| `sort` | `{ key, order: 'asc' \| 'desc' } \| null` | — | Controlled sort |
| `defaultSort` | Same as above | `null` | Uncontrolled initial sort |
| `onSortChange` | `(key: string, order: 'asc' \| 'desc' \| null) => void` | — | Fires when a sort icon is clicked; `order` is `null` when sorting is cleared |
| `filteredKeys` | `string[]` | — | Controlled: which columns have a filter applied |
| `defaultFilteredKeys` | `string[]` | `[]` | Uncontrolled: each click toggles that column's state |
| `onFilterClick` | `(key: string, e: MouseEvent<HTMLButtonElement>) => void` | — | Escape hatch for custom filter panels; `e.currentTarget` is the real icon button |
| `selectedRowKeys` | `Key[]` | — | These rows show the selected background (#51A2FF 8%) |
| `onRowClick` | `(record: T, index: number) => void` | — | Row click |
| `className` / `style` | | | Applied to the outer rounded container |

### TableColumn

| Field | Type | Default | Description |
|---|---|---|---|
| `key` | `string` | Required | Column id, used in sort and filter callbacks |
| `title` | `ReactNode` | Required | Header text |
| `dataIndex` | `keyof T` | — | Which field to display; ignored when `render` is set |
| `render` | `(record: T, index: number) => ReactNode` | — | Custom cell |
| `type` | `'text' \| 'number' \| 'actions'` | `'text'` | See section 3 (determines alignment) |
| `width` | `number \| string` | — | Column width |
| `sorter` | `true \| (a: T, b: T) => number` | — | Shows the sort icon. When a function is passed, the table sorts locally (descending is the reverse) |
| `filterable` | `boolean` | `false` | Shows the filter icon |
| `filterMenu` | `MenuProps` | — | Standard filter menu; Table anchors it internally to the real filter icon using Dropdown; the filter icon is shown automatically when set |

## 5 · Size specs

Header and cells are both 40 high, with 12 left and right padding and font size 12. Header background #242628, text #AAAAAA, 1px #323638 dividers between columns. Cell background #101112, text #F2F2F2, 1px #17191A dividers between rows. Unselected rows on hover use `--molar-table-row-background-hover`: 10% #8894AE overlaid on #101112, composited to an opaque #1C1E22. Outer frame corner radius 8. Header icons 16×16, 4 apart.

## 6 · Don't

- Don't put text buttons in the actions column; use IconButton, and collect multiple actions into a "更多" (More) menu.
- Don't add a hover color to header icons.
