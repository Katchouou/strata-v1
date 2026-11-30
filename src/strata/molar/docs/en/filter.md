# Filter

Filter buttons and button groups for the list page toolbar, plus the multi-condition filter panel. Figma Filter `2081:7611`, Filter Group panel `2102:8609`.

This directory exports three components:

| Component | What it is |
|---|---|
| `Filter` | The filter button itself (only a trigger; it has no popover of its own) |
| `FilterGroup` | A row of filter buttons / search boxes, gap 12 |
| `FilterPanel` | Multi-condition panel: each row is "field + value", with "清除 / 应用筛选" (Clear / Apply filters) at the bottom |

Popovers are always opened with `Dropdown`. Once a Filter is placed inside a Dropdown, it automatically shows the Active border while the panel is open, so there is no need to pass `active` manually.

## 1 · Import

```tsx
import { Filter, FilterGroup, FilterPanel, Dropdown, Search, type FilterCondition } from '@molar/design-system';
```

## 2 · Usage

Single-item filter (opens a list; after a selection the button shows the selected value):

```tsx
<Dropdown menu={{ mode: 'single', items: STATUS_ITEMS, selectedKeys: status ? [status] : [],
  onSelectionChange: ([k]) => setStatus(k as string) }}>
  <Filter label={status ? STATUS_TEXT[status] : undefined} />
</Dropdown>
```

Multi-condition filter (opens FilterPanel; after applying, the button shows the condition count):

```tsx
const [applied, setApplied] = useState<FilterCondition[]>([]);
const [draft, setDraft] = useState<FilterCondition[]>([]);

<FilterGroup>
  <Dropdown
    onOpenChange={(open) => open && setDraft(applied.length ? applied : [{ field: null, value: null }])}
    panel={({ close }) => (
      <FilterPanel
        fields={FIELDS}
        values={(field) => VALUES[field as string] ?? []}
        conditions={draft}
        onConditionsChange={setDraft}
        onApply={(rows) => { setApplied(rows); close(); }}
        onClear={() => setApplied([])}
      />
    )}
  >
    <Filter type="multi" count={applied.length} selected={applied.length > 0} />
  </Dropdown>
  <Search value={keyword} onChange={(e) => setKeyword(e.target.value)} />
</FilterGroup>
```

FilterPanel behavior:

- In each row, the field is selected on the left and the value on the right; both are single-select dropdowns. After the field changes, that row's value is cleared.
- While no field has been selected on the left, the value box on the right of the same row is disabled (40% opacity, cannot be opened). A value can be selected only after a field is selected. The value box is also disabled when the field has no available values.
- Both dropdowns open the dark Regular menu (#0B0D0E), distinguishing it from the #242628 panel; each menu matches the width of its select box.
- "添加筛选条件" (Add filter condition) adds an empty row, and the minus sign on the right deletes that row.
- "应用筛选" (Apply filters) passes only rows with both a field and a value selected to `onApply`.
- "清除" (Clear) resets the panel to a single empty row, then calls `onClear`.

## 3 · Filter types and states

| `type` | Figma Type | Width | Content |
|---|---|---|---|
| `default` (default) | Default | 136 | Icon + text (default "选择" (Select)) + dropdown arrow on the right |
| `multi` | Multi Group | 84 | Funnel icon + "筛选" (Filter) + condition count |

| State | How to get it | Style |
|---|---|---|
| Rest | Default | No border, text #8894AE |
| Hover | Mouse hover | Border #51A2FF 50% |
| Active | Inside a Dropdown with the panel open, or `active` | Border #006AFF 80% |
| Selected | `selected` | Border #51A2FF 50%, text and icon #51A2FF, `multi` shows `count` |
| Disable | `disabled` | 40% opacity, not clickable |

## 4 · API

### Filter

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'default' \| 'multi'` | `'default'` | See section 3 |
| `label` | `ReactNode` | `'选择'` / `'筛选'` | Button text; pass the selected value after a value is selected |
| `icon` | `ReactNode \| null` | Circle / funnel | 16×16 leading icon; `null` hides it |
| `count` | `number` | — | `multi` only: number of applied conditions, shown only when `selected` |
| `active` | `boolean` | Follows Dropdown | Forces the Active border |
| `selected` | `boolean` | `false` | Filter has been applied |
| `disabled` | `boolean` | `false` | Disabled |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native `type` |

### FilterGroup

Ordinary `div` attributes. Arranged horizontally, gap 12, can wrap.

### FilterPanel

| Prop | Type | Default | Description |
|---|---|---|---|
| `fields` | `SelectOption[]` | Required | Options for the left dropdown in each row (what to filter by) |
| `values` | `SelectOption[] \| (field) => SelectOption[]` | Required | Options for the right dropdown; when a function is passed, they change with the row's field |
| `conditions` | `FilterCondition[]` | — | Controlled rows |
| `defaultConditions` | `FilterCondition[]` | One empty row | Uncontrolled initial rows |
| `onConditionsChange` | `(rows: FilterCondition[]) => void` | — | Fires when rows are added, deleted, or changed, and on clear |
| `onApply` | `(rows: FilterCondition[]) => void` | — | Apply filters; contains only complete rows |
| `onClear` | `() => void` | — | Clear |
| `title` | `ReactNode` | `'筛选条目'` | Title |
| `hint` | `ReactNode` | `'支持多项条件'` | Hint to the right of the title |
| `fieldPlaceholder` / `valuePlaceholder` | `ReactNode` | `'请输入'` | Placeholder text when nothing is selected |
| `addText` | `ReactNode` | `'添加筛选条件'` | Text of the add-row button |
| `clearText` / `applyText` | `ReactNode` | `'清除'` / `'应用筛选'` | Footer button text |

`FilterCondition` = `{ field: string | number | null; value: string | number | null }`.

## 5 · Size specs

**Filter**: height 32 · padding 7×12 · gap 6 · background #0B0D0E · radius 8 · font size 12/18. Icon and dropdown arrow 16×16.

**FilterPanel**: width 394 · background #242628 · radius 8. Header padding 12, title 12 #F2F2F2, hint 10 #AAAAAA, with a 1px #323638 divider below. Content area padding 8, row gap 4. The two dropdowns in each row are each height 32, background #17191A, border #242628, radius 8; hover border #51A2FF 50%, when open #006AFF 80%, disabled 40% opacity; the popup menu is dark Regular (container #0B0D0E), with width equal to the select box. Minus sign 14×14. "添加筛选条件" height 32, #51A2FF. Footer padding 12, two small buttons with gap 8.

## 6 · Don't

- Filter has no popover of its own; do not place a Filter by itself without wrapping it in a Dropdown.
- Do not let `multi` show a number when no conditions are applied; `count` appears only when `selected`.
- Rows changed in FilterPanel are first stored as a draft and take effect only after clicking "应用筛选". Do not refresh the list directly in `onConditionsChange`.
