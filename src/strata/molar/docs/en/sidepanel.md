# SidePanel

A configuration panel beside a page or tool. It comes in 3 shells, and the inside is assembled from dedicated small parts + existing form components (Field · Input · Search · Checkbox · Toggle · Button · Switcher). Figma: workflow 2893:57274 / 2893:57832 · in-tool 2878:52971 · tool configuration 2882:54631.

## 1 · Import

```tsx
import {
  SidePanel,
  // Workflow
  SidePanelTitleRow, SidePanelCheckGroup, SidePanelTeam, SidePanelDivider,
  // In-tool
  SidePanelToolbar, SidePanelList, SidePanelLabel, SidePanelNodeGroup, SidePanelNodeItem,
  // Tool configuration
  SidePanelToggle, SidePanelExpand, SidePanelExpandItem, SidePanelOption, SidePanelAdd,
} from '@molar/design-system';
```

## 2 · Which shell to use

| `kind` | Where to use | Size / background | Top |
|---|---|---|---|
| `workflow` (default) | Beside workflow nodes | 250 wide · #101112 · corner radius 16 | `tabs` (14px, blue glowing bar below the selected tab) |
| `tool` | Inside annotation tools | 276 wide · #17191A · 1px #242628 stroke | None; put `SidePanelToolbar` as the first child |
| `config` | Tool configuration | 280 wide · #17191A · 1px #242628 stroke | `title` (14px) |

Height is not fixed; set it with `style={{ height }}` (Figma: workflow 780 · in-tool 860 · tool configuration 796).

### Which shell each part belongs to

| Shell | Part | What it is |
|---|---|---|
| workflow | `SidePanelTitleRow` | 12px title + actions on the right (“快捷通过” (Quick approve) + “添加团队” (Add team)) |
| workflow | `SidePanelCheckGroup` | Title + a row of Checkboxes (“可打回至” (Can send back to)) |
| workflow | `SidePanelTeam` | Round avatar + team name + minus button |
| Shared | `SidePanelDivider` | 1px #242628 divider |
| tool | `SidePanelToolbar` | Switcher on the left (“标注” (Annotate) / “修订” (Revise)) + 16×16 icon buttons on the right |
| tool | `SidePanelList` / `SidePanelLabel` | Frame label list / one frame label row (#1 “标签名称” (Label name) · “第n帧” (Frame n)) |
| tool | `SidePanelNodeGroup` / `SidePanelNodeItem` | Node group card at the bottom / one item in the group (with the error reason) |
| config | `SidePanelToggle` | A row of text + Toggle (“必填” (Required)) |
| config | `SidePanelExpand` / `SidePanelExpandItem` | Collapsible question card / one item inside the card (question, question type, options) |
| config | `SidePanelOption` | Option card (“选项1” (Option 1) ×, input box, “添加子问题” (Add sub-question)) |
| config | `SidePanelAdd` | A row with a plus sign (“新增问题” (New question)) |

## 3 · Usage

### Workflow

```tsx
<SidePanel
  tabs={[{ key: 'node', label: '节点配置' }, { key: 'team', label: '团队配置' }]}
  activeKey={tab}
  onChange={setTab}
  footer={tab === 'team' ? (
    <Button variant="secondary" onClick={removeAll}>
      <span style={{ color: '#D44D64' }}>全部删除</span>
    </Button>
  ) : undefined}
  style={{ height: 780 }}
>
  {tab === 'node' ? (
    <>
      <Field label="节点名称"><Input defaultValue="标注" /></Field>
      <SidePanelCheckGroup label="可打回至">
        <Checkbox defaultChecked>标注</Checkbox>
        <Checkbox>标注内审</Checkbox>
        <Checkbox>审核</Checkbox>
      </SidePanelCheckGroup>
      <SidePanelDivider />
      <SidePanelTitleRow
        title="快捷通过"
        extra={<Button variant="brandText" icon={<AddIcon />}>添加团队</Button>}
      />
    </>
  ) : (
    <>
      <SidePanelTitleRow
        title={`已添加团队（${teams.length}/60）`}
        extra={<Button variant="ghost" size="small" iconOnly icon={<PlusSmallIcon />} aria-label="添加团队" />}
      />
      <Search placeholder="搜索团队" style={{ width: '100%' }} />
      {teams.map((t, i) => <SidePanelTeam key={t.id} name={t.name} onRemove={() => remove(i)} />)}
    </>
  )}
</SidePanel>
```

- Clicking a tab switches to it directly; the blue bar does not slide. The panel only manages the tabs; what is shown below is up to you, based on `activeKey`.
- The plus button in the title row uses `size="small"` (24×24), the same size as the minus button in the team rows below, and the two are right-aligned.
- `footer` sticks to the bottom of the panel; the panel needs a height.

### In-tool

```tsx
<SidePanel kind="tool" style={{ height: 860 }}>
  <SidePanelToolbar
    options={['标注', '修订']}
    value={mode}
    onChange={setMode}
    actions={[
      { key: 'sort', icon: <ListSortIcon />, label: '列表' },
      { key: 'tune', icon: <TuningIcon />, label: '调节' },
      { key: 'filter', icon: <FunnelOutlineIcon />, label: '筛选' },
      { key: 'more', icon: <DotsIcon />, label: '更多' },
    ]}
  />
  {mode === '标注' ? (
    <SidePanelList>
      {labels.map((l) => (
        <SidePanelLabel
          key={l.id}
          index={l.no}
          name={l.name}
          frame={`第${l.frame}帧`}
          status={l.status} // 'none' not annotated · 'partial' partly annotated · 'done' annotation complete
          onLock={() => lock(l.id)}
          onHide={() => hide(l.id)}
          onDelete={() => remove(l.id)}
        />
      ))}
    </SidePanelList>
  ) : (
    <SidePanelNodeGroup caption="节点：整数团队123验收" title="标签/组">
      <SidePanelNodeItem index={1} name="标签名称" frame="第n帧" reason="判错原因：场景判断需要修订" />
    </SidePanelNodeGroup>
  )}
</SidePanel>
```

- The 标注 / 修订 tabs contain different things: 标注 holds the `SidePanelList` frame label list, and 修订 holds the `SidePanelNodeGroup` node group card. Switch between them yourself based on the Switcher's `value`.
- A frame label row shows only “#1 标签名称 · 第n帧 · circle” by default. Only when the mouse moves to the **far right** of the row (the 72px where the buttons appear) do the lock / hide / delete buttons slide out; at the same time the label box narrows and the “第n帧” text fades out. They retract when the mouse moves back to the left or leaves the row (0.3 seconds). When the system has “减少动态效果” (Reduce motion) on, it switches instantly. Only buttons whose callbacks are passed are shown; if none are passed, none appear.
- To keep the hover state shown permanently (for example, for screenshot comparison), pass `className="is-hover"` to `SidePanelLabel`.
- In the 修订 tab, each item in the node group changes its background from #17191A to #242628 on hover.

### Tool configuration

```tsx
<SidePanel kind="config" title="组件设置" style={{ height: 796 }}>
  <Field label="名称"><Input placeholder="请输入" /></Field>
  <SidePanelDivider />
  <SidePanelToggle label="必填" defaultChecked />
  {flatQuestions.map((q) => (
    <SidePanelExpand key={q.id} title={`Q${q.no} 未命名问题`} onDelete={() => removeQuestion(q.id)}>
      <SidePanelExpandItem label="问题">
        <Input variant="fill" placeholder="请输入" />
      </SidePanelExpandItem>
      <SidePanelExpandItem label="问题类型">
        <Dropdown
          matchWidth
          menu={{ items: [{ key: '单选', label: '单选' }, { key: '多选', label: '多选' }], onItemClick: (k) => setType(String(k)) }}
        >
          <Input variant="fill" readOnly value={type} suffix={<ArrowDownIcon />} />
        </Dropdown>
      </SidePanelExpandItem>
      <SidePanelExpandItem
        label="选项"
        extra={<Button variant="ghost" size="medium" icon={<PlusSmallIcon />}>新增选项</Button>}
      >
        <SidePanelOption name="选项1" onRemove={removeOption} onAddChild={() => addChild(q.id)}>
          <Input variant="fill" placeholder="请输入" />
        </SidePanelOption>
      </SidePanelExpandItem>
    </SidePanelExpand>
  ))}
  <SidePanelAdd onAdd={addQuestion} />
</SidePanel>
```

- Question titles are written with their number as “Q1 未命名问题” (Q1 Untitled question). “新增问题” adds a sibling question at the end (Q2, Q3…); “添加子问题” in an option adds a sub-question under this question (Q1.1, Q1.2…), and sub-questions are shown right after their parent question. Deleting a question also deletes its sub-questions, and the later numbers shift up. Numbers are calculated from your data and passed into `title`; the component does not handle numbering. The `flatQuestions` above is the question tree flattened in the order “parent question, its sub-questions, next question”, with each item carrying its number `no` (see `numbered()` in the playground for how).
- `SidePanelExpand` expands / collapses when the title row is clicked (or on Enter / Space after Tab focus); it is expanded by default. Hovering the title row shows a delete button; clicking delete does not toggle expand/collapse.
- The background of `Input variant="fill"` inside the cards automatically matches the card (question card #17191A, option card #242628); no need to change it yourself.
- Question type: a read-only fill Input wrapped in `Dropdown matchWidth`. The menu uses the default Regular (no `mode` passed, no check marks), with the same width as the input box. When open, the arrow on the right points up. Clicking anywhere in the box (text, blank space, the right arrow) opens it, and clicking again closes it; clicking outside, pressing Esc, or selecting an item also closes it. The input box is read-only, so opening with the keyboard (Enter / Space) requires adding `onKeyDown` yourself (see the playground for reference).
- The × on the option card is a small Subtle Grey icon button: #AAAAAA with no background by default, gray background + #F2F2F2 on hover.

## 4 · States

| Part | Default | Hover |
|---|---|---|
| Workflow tabs | Unselected #8894AE · selected #FFFFFF, with a 24×2 blue glowing bar below | — |
| Toolbar icon buttons | #F2F2F2 | #FFFFFF |
| Frame label row buttons (lock / eye / delete) | Hidden; slide out when the mouse moves to the far right of the row (0.3 seconds), #AAAAAA with no background | Gray background + icon brightens; delete icon turns red #D44D64 |
| Each node group item (修订) | #17191A | #242628 |

### Annotation state of frame labels (`status`)

| Value | Meaning | Icon (20×20 box, shape 12×12) |
|---|---|---|
| `'none'` (default) | Not annotated | Empty circle #5C5C63 |
| `'partial'` | Partly annotated | Circle + top-right quarter sector, #5C5C63 |
| `'done'` | Annotation complete | Solid blue circle + check mark, #51A2FF at 80% opacity |

The icon has an `aria-label` (未标注 (Not annotated) / 标注一半 (Partly annotated) / 标注完成 (Annotation complete)), so screen readers can read the state. The state icon stays visible when the buttons slide out.
| Option card × | #AAAAAA with no background (small Subtle Grey) | Gray background + #F2F2F2 |
| Question type arrow | Points down | Points up when the menu is open |
| Question card delete button | Hidden; appears when the title row is hovered, #AAAAAA | Gray background + red #D44D64 |
| Question card arrow | Points down when expanded | Rotates to point right when collapsed |
| New question plus | #F2F2F2 with no background | Gray background |

## 5 · API

### SidePanel

| Prop | Type | Default | Description |
|---|---|---|---|
| `kind` | `'workflow' \| 'tool' \| 'config'` | `'workflow'` | Shell type |
| `tabs` | `TabItem[]` | — | workflow: top tabs `{ key, label, disabled? }` |
| `activeKey` | `string` | — | Controlled selected tab |
| `defaultActiveKey` | `string` | First enabled tab | Uncontrolled initial value |
| `onChange` | `(key: string) => void` | — | Fires when another tab is clicked |
| `title` | `ReactNode` | — | config: top title |
| `footer` | `ReactNode` | — | workflow: content stuck to the bottom (“全部删除” (Delete all)) |
| `className` / `style` | | | Applied to the outer `<div>` |

### Workflow parts

| Component | Prop | Type | Description |
|---|---|---|---|
| `SidePanelTitleRow` | `title` | `ReactNode` | Required, 12px title on the left |
| | `extra` | `ReactNode` | Actions on the right, usually a Button |
| `SidePanelCheckGroup` | `label` | `ReactNode` | Required, title above |
| | `children` | `ReactNode` | Checkboxes, laid out horizontally with 16 spacing |
| `SidePanelTeam` | `name` | `ReactNode` | Required, team name (truncated when too long) |
| | `avatar` | `ReactNode` | Content inside the 20×20 circle; defaults to a user icon |
| | `onRemove` | `() => void` | Minus button; not shown if not passed |
| | `removeLabel` | `string` | Accessible name of the minus button; defaults to `'移除'` |
| `SidePanelDivider` | — | | Divider, `role="separator"` |

### In-tool parts

| Component | Prop | Type | Description |
|---|---|---|---|
| `SidePanelToolbar` | `options` | `Array<string \| SwitcherOption>` | Required, options of the Switcher on the left |
| | `value` / `defaultValue` / `onChange` | | Same as Switcher |
| | `actions` | `SidePanelToolAction[]` | Icon buttons on the right `{ key, icon, label, onClick? }`; `label` is the accessible name and the hover hint |
| `SidePanelList` | `children` | `ReactNode` | SidePanelLabel items, vertical spacing 12 |
| `SidePanelLabel` | `index` | `ReactNode` | Required, displayed as `#index` |
| | `name` | `ReactNode` | Required, label name (truncated when too long) |
| | `frame` | `ReactNode` | Frame text on the right; hidden when the buttons slide out |
| | `icon` | `ReactNode` | 12×12 type icon; defaults to a clipboard |
| | `status` | `'none' \| 'partial' \| 'done'` | Annotation state at the far right: not annotated (empty circle) / partly annotated / annotation complete; defaults to `'none'` |
| | `onLock` / `onHide` / `onDelete` | `() => void` | Buttons that appear on hover at the far right of the row: lock / hide / delete; not shown if not passed |
| `SidePanelNodeGroup` | `title` | `ReactNode` | Required, card title (“标签/组” (Label/group)) |
| | `caption` | `ReactNode` | 10px gray text above the card |
| | `icon` | `ReactNode` | Title icon; defaults to a clipboard |
| `SidePanelNodeItem` | `index` / `name` | `ReactNode` | Required |
| | `frame` | `ReactNode` | Frame number on the right |
| | `reason` | `ReactNode` | A #AAAAAA line below (error reason) |
| | `icon` | `ReactNode` | Defaults to a clipboard |

### Tool configuration parts

| Component | Prop | Type | Description |
|---|---|---|---|
| `SidePanelToggle` | `label` | `ReactNode` | Required, text on the left |
| | `checked` / `defaultChecked` / `onChange` / `disabled` | | Same as Toggle |
| `SidePanelExpand` | `title` | `ReactNode` | Required, title row text |
| | `open` | `boolean` | Controlled expanded state |
| | `defaultOpen` | `boolean` | Uncontrolled initial value; defaults to `true` |
| | `onOpenChange` | `(open: boolean) => void` | Fires when the title row is clicked |
| | `onDelete` | `() => void` | Delete button on hover; not shown if not passed |
| `SidePanelExpandItem` | `label` | `ReactNode` | Required, title above |
| | `extra` | `ReactNode` | Right side of the title row (“新增选项” (New option) button) |
| `SidePanelOption` | `name` | `ReactNode` | Required, option name |
| | `onRemove` | `() => void` | × button (small Subtle Grey); not shown if not passed |
| | `onAddChild` | `() => void` | “添加子问题” link; not shown if not passed |
| | `addChildText` | `ReactNode` | Defaults to `'添加子问题'` |
| `SidePanelAdd` | `text` | `ReactNode` | Defaults to `'新增问题'` |
| | `onAdd` | `() => void` | Plus button |
| | `addLabel` | `string` | Accessible name of the plus button; defaults to `text` |

All parts accept `className` / `style` and native div attributes.

## 6 · Size specs

- Shell: padding 16. workflow: 16 between children, 12 within the content area; tool / config: 20 between children, 12 within the config content area.
- Workflow tabs: each 56 wide with centered text, 20 apart; blue bar 24×2, gradient rgba(44,134,254,.8)→#006CFF, 6px glow.
- Team row: height 24 · avatar 20×20 circle · 8 between avatar and name · minus button 24×24. Title row plus button 24×24, icon 11×11, right-aligned with the minus button.
- Toolbar: Switcher height 26 (option height 18, padding 4×16); icon buttons 16×16, 6 apart.
- Frame label row: height 36 · padding 8 · corner radius 8 · #101112 · 1px #242628; type icon 12×12; hover buttons 20×20, icon 13×13, 4 apart, 68 wide in total for all three; the trigger area is the rightmost 72 of the row (68 + 4 gap); slide out / retract 0.3 seconds.
- Node group: title row height 36 · #17191A; content area padding 8 · #101112; each item padding 6×8 · corner radius 8 · background #17191A · no stroke. The card and each item fill the width (fill), and the width follows the panel: 276 panel → 242 card → 224 item.
- Question card: title row height 36 · padding 8×12 · #17191A; content area padding 8 · gap 12 · #101112; arrow 14×14.
- New question row: height 32 · padding 6×12 · corner radius 8; plus button 16×16, icon 11×11.
- Option card: padding 6×8 · corner radius 8 · #17191A; × button 24×24 (-2 margin on all four sides, row height stays 20), icon 12×12.

## 7 · Don't

- Don't put `SidePanelToolbar` in the workflow shell, and don't pass `tabs` to the tool shell. Each shell's top is fixed.
- Don't keep the lock / eye / delete buttons visible all the time on frame label rows; they appear only when the mouse moves to the far right of the row.
- Don't put the frame label list and the node group under the same tab; 标注 holds only the list and 修订 holds only the node group.
- Put dangerous actions like “全部删除” in `footer` at the bottom; don't sandwich them in the middle of the list.
- Don't change the panel width yourself. The widths of the three shells come from Figma, and the tool area layout is arranged around these widths.
