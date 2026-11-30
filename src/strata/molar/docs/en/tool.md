# Tool (Type Icon · Operation Panel Item · Default Toolbar · Container · Canvas Drag and Drop / Preview)

Base pieces for the tool editing page. Figma Tool types `2178:26697`, tool operating panel item `2185:26771`, default toolbar `2178:26358`, the Tool Container set, plus the editing page scenarios 「编辑-拖动添加组件/容器」 (Edit - drag to add component/container), 「编辑-容器内移动组件(包括跨容器)」 (Edit - move component within container (including across containers)), 「编辑-容器内交换组件」 (Edit - swap components within container), 「编辑-移动组件至容器外」 (Edit - move component out of container), and the preview page 「预览-容器最小高度128，组件96」 (Preview - container min height 128, component 96) (Component Preview `2190:27530`).

## 1 · Import

```tsx
import {
  ToolTypeIcon, ToolItem, Toolbar, DefaultToolbar, DEFAULT_TOOLBAR_ITEMS, TOOL_DRAG_TYPE,
  ToolCanvas, ToolComponent, ToolContainer, ToolPlaced, ToolLink, ToolPreview,
} from '@molar/design-system';
// Icons
import {
  ToolTypeMarkdownIcon, ToolTypeImageIcon, ToolTypeAudioIcon,
  ToolTypePdfIcon, ToolTypeVideoIcon, ToolTypeTextIcon,
  ToolContainerIcon, ClipboardIcon,
} from '@molar/design-system';
```

## 2 · Usage

```tsx
// Type icon: 28×28 gradient square
<ToolTypeIcon type="markdown" />

// Single operation panel item
<ToolItem icon={<ToolTypeTextIcon />} label="文本" />
<ToolItem icon={<ToolTypeTextIcon />} label="文本" selected />

// Default toolbar: uses the spec's built-in items, order, dividers, and icons
const [active, setActive] = useState<Key | null>(null);
<DefaultToolbar
  activeKey={active}
  onChange={setActive}
/>

// Editing page: toolbar + canvas; the canvas accepts items dragged in from the toolbar
const [layout, setLayout] = useState<ToolCanvasColumn[]>([]);
const [sel, setSel] = useState<string | null>(null);
<div style={{ display: 'flex' }}>
  <Toolbar items={...} />
  <ToolCanvas value={layout} onChange={setLayout} selectedKey={sel} onSelect={setSel} />
  <SidePanel kind="config" title="组件设置">…</SidePanel>
</div>

// Layout data: column → container → component. Set link to another component's key and the 「联动」 (Link) tag is shown
const layout: ToolCanvasColumn[] = [
  {
    key: 'col-a',
    containers: [
      {
        key: 'ctn-1',
        name: 'Container_1',
        items: [
          { key: 'audio-1', type: 'audio', name: 'Audio_1', link: 'video-1' },
          { key: 'video-1', type: 'video', name: 'Video_1', link: 'audio-1' },
        ],
      },
    ],
  },
];

// Preview mode: same layout, components render real content (pairs with ToolHeader's 「预览」 (Preview) switch)
const [preview, setPreview] = useState(false);
<ToolHeader title="问卷设置" preview={preview} onPreviewChange={setPreview} />
<ToolCanvas mode={preview ? 'preview' : 'edit'} value={layout} onChange={setLayout} selectedKey={sel} onSelect={setSel} />
// Component content and show-title are set on the item; after selecting a component, toggle showName in the side panel
{ key: 'audio-1', type: 'audio', name: 'Audio_1', src: '/media/a.m4a', showName: false }
<SidePanelToggle label="展示标题" checked={item.showName ?? true} onChange={(v) => update(item.key, { showName: v })} />

// Use the preview card on its own
<ToolPreview type="text" name="Text_1" content="A dog is a type of domesticated animal." />
<ToolPreview type="image" name="Image_1" src="/media/cover.png" showName={false} />

// Statically display a single state
<ToolComponent />                                              // Empty state
<ToolComponent state="select" type="video" name="Video_1" link={{ type: 'audio', name: 'Audio_1' }} />
<ToolContainer name="Container_1" selected>
  <ToolPlaced type="markdown" name="Markdown_1" />
</ToolContainer>

// Write your own drop zone (when not using ToolCanvas): dataTransfer holds the item's key (a string)
<div
  onDragOver={(e) => {
    if (e.dataTransfer.types.includes(TOOL_DRAG_TYPE)) e.preventDefault();
  }}
  onDrop={(e) => {
    const key = e.dataTransfer.getData(TOOL_DRAG_TYPE); // 'text' / 'image' / ...
  }}
/>
```

`ToolType*Icon` is a 12-unit graphic. Placed in a 16px toolbar icon slot, it becomes the Figma 16px version (the same graphic scaled proportionally), so no separate icon set is needed.

## 3 · Which one to use / States

**Type icon `type`**: `markdown` / `image` / `audio` / `pdf` / `video` / `text`. All 6 look the same; only the graphic changes.

**ToolItem states**

| State | Syntax | Effect |
|---|---|---|
| Rest | Default | Transparent background, #8894AE, radius 16 |
| Brand Rest | `tone="brand"` or `key="container"` | Transparent background, #51A2FF, radius 16; does not mean Select |
| Hover | Mouse hover (use `className="is-hover"` for static display) | Background #242628, #F2F2F2, radius 12 |
| Select | `selected` | Background #242628 + 1px #51A2FF stroke, #51A2FF, radius 12 |
| Dragging (in place) | `dragging` | Select without the stroke, 50% overall visibility |

**Default toolbar**

- When a page uses the spec toolbar, prefer `DefaultToolbar`; it has the items, order, dividers, icons, and the container's brand Rest built in.
- The current item is in the Select state (with a stroke). When `activeKey` is not passed it is uncontrolled, and the initial value comes from `defaultActiveKey` (nothing selected by default).
- `Toolbar` recognizes the spec item `key: 'container'` as `tone: 'brand'` by default; even without `tone`, it stays Rest when there is no `activeKey`, showing only blue text and icon, with no Select background or stroke. An explicit `tone` can override the default tone.
- Items can be dragged (native HTML drag and drop). While dragging, the item left in place becomes "dragging", and a copy in the Select state follows the mouse.
- Dragging does not change the current selection; only a click triggers `onChange`.
- Write the drop zone yourself: in `onDragOver`, check `TOOL_DRAG_TYPE` and then call `preventDefault()`; in `onDrop`, get the key with `getData(TOOL_DRAG_TYPE)`.
- Pass `draggable={false}` when dragging is not needed.

**ToolComponent state `state`** (single-component container)

| State | Effect | When |
|---|---|---|
| `rest` | #0B0D0E + 1px #242628 | Default |
| `select` | 2px #51A2FF | The selected component |
| `swap` | 2px #51A2FF + 8% blue background | A component is dragged onto its middle; dropping swaps them |
| `ghost` | #17191A, no stroke | The dragged-away component left in place (content 40% visible on the canvas) |
| `active` | 2px #51A2FF@50% + 8% blue background | Dragged over an empty container |

Without `type`, it is the empty state 「空容器，拖组件到此处」 (Empty container, drag a component here).

**ToolCanvas drag-and-drop rules**

| What is dragged | Where it is dropped | Indicator | Result |
|---|---|---|---|
| Toolbar 「容器」 (Container) or a component | Empty canvas | Whole canvas Active (#51A2FF stroke + 8% blue) | Creates a new column + one container |
| Toolbar component / component on the canvas | Between two components | 2px #51A2FF blue line | Inserted at this position in the container (can cross containers) |
| Toolbar component / component on the canvas | Empty container | Empty state becomes Active | Placed into this container |
| Component on the canvas | The middle of another component (25%–75% of its height) | Target becomes Swap | The two components swap positions (can cross containers) |
| Toolbar component / component on the canvas | Within 8px of a container header / container bottom edge | 2px #44DAB9 green bar | Moved out of the container; a new container is created here to hold it |
| Anything | Within 16px of the left or right side of a column | Vertical green bar | A new column is created here |
| Toolbar 「容器」 / dragging a container header | Between containers | Green bar | Creates an empty container / moves the whole container |

**ToolCanvas layout mode `layoutMode`** (switched by 「填充 / 瀑布」 (Fill / Waterfall) at the top; applies to the whole canvas)

| | Fill `fill` (default) | Waterfall `waterfall` |
|---|---|---|
| Component height | Fills the container; within the same container, height is allocated by weight (`size`), and everything is visible | Determined by the content, stacked top to bottom; the last component has a 1px #242628 stroke along its bottom edge |
| Container scrolling | Does not scroll; when all components are squeezed to their min height and still do not fit, the canvas content grows taller and the whole canvas scrolls vertically, with proportions unchanged | When content overflows, the container scrolls vertically on its own; no horizontal scrolling (wide content scrolls horizontally inside the component) |
| Canvas height | Fixed at 1.0 screen (`screenHeight`, default 796) | Content height `heightScale` 1.0–3.0 screens; the canvas itself is one screen tall and scrolls vertically to view; `fit` = fit: the whole canvas is scaled proportionally to one screen with no scrolling, the icons and names in the middle of the cards are scaled up inversely to stay readable, and drag and drop and resizing still work |
| Insertion | Rejected when the remaining space in the container cannot fit a component 96 high (drag and drop shows no drop point, quick add returns `null`) | No limit |
| Draggable edges | Columns, containers, components | Columns, containers (component height is determined by content) |

- Waterfall → fill: the components' height ratios (`size`) are cleared and redistributed evenly; fill → waterfall: the ratios are kept but not used for rendering.
- Canvas height and fit are saved by the consumer (see the playground): when switching back to fill, pass `heightScale={1}`, and when switching back to waterfall, pass the previous value back.

**Selection and keyboard shortcuts** (edit mode; applies to the canvas clicked last; not triggered while typing in an input or when a dialog is open)

| Action | Effect |
|---|---|
| Click a component / container header | Selects it |
| Click any blank area | Clears the selection: the page, blank areas of the top toolbar, blank areas of the side panel, blank canvas, and blank space below the components in a container all count. Only clicking a control keeps the selection: buttons, inputs, dropdowns, switches, form items, toolbar items, dialogs / dropdown menus / Toast / Tooltip; add `data-keep-selection` to other areas that should keep it |
| Esc | Clears the selection |
| Delete / Backspace | Deletes the selected item: a component deletes only itself and the container stays; a container is deleted together with the components inside it |
| Ctrl / ⌘ + C | Copies the selected component or container |
| Ctrl / ⌘ + V | Pastes a new copy (new key and name, no link): a component goes below the selected component, or at the end of the selected container; a container goes below the selected container (or the container of the selected component). In fill mode, nothing is pasted when there is not enough space |

After copy / paste, `onShortcut(action, 'component' | 'container')` fires, where `action` is `'copy' | 'paste' | 'paste-empty' | 'paste-no-target' | 'paste-full'`, and the page shows a Toast based on it. The clipboard is shared among all canvases on the same page.

**Scrollbars**: the canvas and container content areas do not use the browser's built-in scrollbars (which take up width when they appear and squeeze the columns narrower). Instead, a thumb is drawn over the content: transparent track, 4px wide rgba(136,148,174,.35) rounded thumb, .6 on hover / drag; it can be dragged and follows the mouse wheel. Wide content inside a component still uses thin native scrollbars with a transparent track.

**Quick add**: when a container is selected, clicking a component button in the left toolbar appends it in order to the end of this container. Use `apiRef` to get `ToolCanvasApi`:

```tsx
const canvas = useRef<ToolCanvasApi>(null);
<ToolCanvas apiRef={canvas} … />
<Toolbar onChange={(key) => {
  if (selectedIsContainer && isToolType(key)) {
    if (!canvas.current?.add(key, selectedKey)) toast.warning('容器空间不足，无法继续添加组件');
  }
}} />
```

`add(type, containerKey)` returns the new component's key, or `null` in fill mode when there is not enough space; `canAdd(containerKey)` only checks. After adding, the container stays selected, so you can click repeatedly.

**ToolCanvas resizing** (edit mode)

| Which edge is dragged | What changes | Minimum |
|---|---|---|
| Between two adjacent columns | The widths of the two columns | 200 per column |
| Between two stacked containers in the same column | The heights of the two containers | 128, and each component inside is no smaller than its own min height |
| Between two stacked components in the same container (fill only) | The heights of the two components | 96, or the height the component content (name row + component + link tag) needs |

- When the mouse moves onto an edge, the cursor becomes a resize cursor, and a 2px #51A2FF blue line lights up along the whole edge (horizontal edges span the full column width; vertical edges between columns span the full column height); press and drag, and the blue line stays lit while dragging.
- Only the two blocks on either side of the edge change; nothing else moves, and the total width / total height stays the same.
- Keyboard: Tab focuses an edge, arrow keys move 16px each time, and holding Shift moves 64px each time.
- The result is stored in the layout (`size`, proportional) and emitted through `onChange`. When a component moves to another container or a container moves to another column, `size` is cleared and the default share is used in the new position; when two components are swapped, the heights of the positions stay the same.
- Resize edges are not shown while dragging and dropping components / containers; preview mode cannot be resized, but keeps the proportions set in edit mode.

**ToolCanvas `mode`**

| Mode | Component | Drag and drop | Size | Selection |
|---|---|---|---|---|
| `edit` (default) | Placeholder card: type icon + name + link tag | Allowed | Containers in a column share the height equally | 2px #51A2FF |
| `preview` | `ToolPreview`: name row + real content (text / image / audio-video player / PDF) | Not allowed; container × is hidden | Container min height 128, component min height 96; the column scrolls when content overflows | 2px #51A2FF |
| `review` | Same as preview; clicking a specific component opens a draggable `ReviewInput` at the mouse click position | Same as preview | Same as preview | Red cross marks wrong, blue check marks right; the header bar 「打回」 (Send back) does not trigger component review |

- Components can be clicked and selected in all three modes. The name row (show title) is controlled by the item's `showName` and is shown by default: in edit mode it is drawn at the top of the placeholder card, and in preview and review it is drawn above the content.
- In preview, the last component in each container fills the remaining height (in Figma the last block is grow).
- When there is no content (no `src` / `content` passed), 「暂无内容」 (No content yet) is shown.

- A component or container that is dragged away leaves a Ghost style in place, and a same-sized card (1px #51A2FF@50% stroke) follows the mouse.
- After dropping, the component just dropped is selected (or the container, when a container is dragged), and `onSelect` fires.
- After a component is moved away, its original container stays and becomes an empty container; when the last container in a column is moved away or closed, the column is removed too.
- Clicking the 「联动」 tag scrolls the canvas to the linked component and flashes a 2px #51A2FF locator stroke on it (fades out after about 1.5 seconds).
- Click a container header to select the container, click a component to select the component, and click a blank area of the canvas to clear the selection; × in the container header closes the container (together with the components inside).
- New component keys / names are generated automatically: `audio-3` / `Audio_3`, `container-2` / `Container_2`, without duplicating existing ones.

## 4 · API

### ToolTypeIcon

| Prop | Type | Description |
|---|---|---|
| `type` | `'markdown' \| 'image' \| 'audio' \| 'pdf' \| 'video' \| 'text'` | Required |
| `className` / `style` | | Applied to the outer `span` |

### ToolItem

| Prop | Type | Default | Description |
|---|---|---|---|
| `icon` | `ReactNode` | Required | 16×16 icon |
| `label` | `ReactNode` | Required | Text |
| `tone` | `'neutral' \| 'brand'` | `'brand'` when `key="container"`, otherwise `'neutral'` | Rest tone; does not mean Select |
| `selected` | `boolean` | `false` | Select state |
| `dragging` | `boolean` | `false` | Style of the item left in place while dragging; `Toolbar` sets it itself |
| `onClick` / `disabled`, etc. | `button` attributes | | Renders as `<button type="button">` |

### Toolbar

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `ToolbarItem[]` | Required | `{ key, icon, label }` or `{ type: 'divider' }` |
| Item `tone` | `'neutral' \| 'brand'` | `'brand'` when `key="container"`, otherwise `'neutral'` | `brand` only changes that item's Rest color |
| `activeKey` | `Key \| null` | — | Controlled current item |
| `defaultActiveKey` | `Key \| null` | `null` | Uncontrolled initial item |
| `onChange` | `(key) => void` | — | Fires when an item is clicked (not when dragged) |
| `draggable` | `boolean` | `true` | Whether items can be dragged |
| `className` / `style` | | | Applied to the outer `div` |

### DefaultToolbar

`DefaultToolbar` is the composite component for the default toolbar and does not need `items`; it uses `DEFAULT_TOOLBAR_ITEMS` as the spec configuration. Use `Toolbar` when other items or another order are needed.

| Export | Description |
|---|---|
| `DefaultToolbar` | Spec default toolbar component |
| `DEFAULT_TOOLBAR_ITEMS` | Spec default item configuration, for scenarios that need to read the same items |

### ToolCanvas

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `ToolCanvasColumn[]` | — | Controlled layout |
| `defaultValue` | `ToolCanvasColumn[]` | `[]` | Uncontrolled initial layout |
| `onChange` | `(value) => void` | — | After a drop / container close, passes the whole new layout |
| `selectedKey` | `string \| null` | — | Controlled selected item (key of a component or container) |
| `defaultSelectedKey` | `string \| null` | `null` | Uncontrolled initial selection |
| `onSelect` | `(key \| null) => void` | — | Fires on click or drop; passes `null` when a blank area is clicked |
| `resolveToolbarKey` | `(key: string) => ToolType \| 'container' \| null` | See description | What a toolbar item key drops. By default `'container'` → container, the 6 type keys → the corresponding components, and others (such as `questionnaire`, since a questionnaire needs imported data first) are not accepted |
| `emptyText` | `ReactNode` | `'从左侧拖入组件，或拖到画布空白处新建容器'` | Empty canvas text |
| `mode` | `'edit' \| 'preview' \| 'review'` | `'edit'` | See "ToolCanvas `mode`" |
| `reviews` | `Readonly<Record<string, ReviewDecision>>` | — | Verdicts for the current frame stored by component key; when the component is reopened, its reason is shown again |
| `onReview` | `(item, decision) => void` | — | Fires when marked right or wrong; Esc only closes and does not submit |
| `layoutMode` | `'fill' \| 'waterfall'` | `'fill'` | See "Layout mode" |
| `heightScale` | `number` | `1` | Waterfall canvas height (screens), 1–3; fill is always 1 |
| `screenHeight` | `number` | `796` | Height of one screen (px) |
| `fit` | `boolean` | `false` | Fit (takes effect in waterfall when `heightScale` > 1) |
| `apiRef` | `Ref<ToolCanvasApi>` | — | `add` / `canAdd`, for quick add |
| `onShortcut` | `(action, what) => void` | — | Callback after copy / paste, see "Selection and keyboard shortcuts" |
| `className` / `style` | | | Applied to the canvas outer element; default height 796, `flex: 1` |

Data structure (keys are unique across the whole layout):

```ts
interface ToolCanvasColumn { key: string; containers: ToolCanvasContainer[]; size?: number }  // size: width share, default 1
interface ToolCanvasContainer { key: string; name: string; items: ToolCanvasItem[]; size?: number }  // size: height share
interface ToolCanvasItem {
  key: string;
  type: ToolType;
  name: string;
  sub?: string;   // Second line, defaults by type: 文本 / 图像 / 音频 / 视频 / 源码 / PDF (Text / Image / Audio / Video / Source / PDF)
  link?: string;  // Key of the linked component; shows the 「联动」 (Link) tag
  showName?: boolean; // Show title; shows the name row in preview, default true
  src?: string;       // Preview content: image / audio / video / PDF URL
  imageFit?: 'thumbnail' | 'contain'; // Show the image as a thumbnail, or fully and proportionally within the allocated content area
  content?: string;   // Preview content: text / Markdown (shown as plain text, line breaks preserved)
  size?: number;      // Height share in the container, default 1 (written after dragging an edge)
}
```

### ToolPreview

Preview card (Figma Component Preview). Each component in `ToolCanvas` preview mode is one of these.

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `ToolType` | Required | Determines the small icon in the name row and how the content is drawn |
| `name` | `ReactNode` | Required | Name row text; used as `aria-label` when not shown |
| `showName` | `boolean` | `true` | Show title |
| `src` | `string` | — | Image / audio / video / PDF URL; audio and video use `AVPlayer` directly |
| `imageFit` | `'thumbnail' \| 'contain'` | `'thumbnail'` | Thumbnails keep the 64px height; when the screenshot is a large image viewing area, use `contain`, which centers it proportionally in the actual content area, allows black bars, and does not crop. The parent must allocate a display height; `fill` used on its own only controls the card. In `ToolCanvas`, set it on the corresponding image item. |
| `content` | `ReactNode` | — | Text / Markdown content |
| `selected` | `boolean` | `false` | 2px #51A2FF inner stroke |
| `fill` | `boolean` | `false` | Fills the parent (used in the canvas) |
| `emptyText` | `ReactNode` | `'暂无内容'` | When there is no content |

### ToolComponent

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `ToolType` | — | Empty state when omitted |
| `name` | `ReactNode` | — | Title; shows 「…」 when wider than 128 |
| `sub` | `ReactNode` | By type | Second line |
| `link` | `ToolLinkProps` | — | 「联动」 tag |
| `state` | `'rest' \| 'select' \| 'swap' \| 'ghost' \| 'active'` | `'rest'` | State appearance |
| `showName` | `boolean` | `false` | Show title: adds the name row at the top of the card (same style as preview). In the canvas it is passed from the item's `showName`, on by default |
| `emptyText` | `ReactNode` | `'空容器，拖组件到此处'` | Empty state text |
| `fill` | `boolean` | `false` | Fills the parent (used in the canvas); the stroke is drawn on the inside |

### ToolContainer

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `ReactNode` | Required | Header name, such as `Container_1` |
| `selected` | `boolean` | `false` | #51A2FF stroke |
| `onClose` | `() => void` | — | Header × |
| `headerProps` | `div` attributes | — | Passed to the header (the canvas uses it as the drag handle) |
| `fill` | `boolean` | `false` | Fills the parent, removes the outer stroke and radius (used in the canvas) |
| `children` | `ReactNode` | | Content area |

### ToolPlaced

A row in the container content area: type icon + title / subtitle. `type` and `name` are required; `sub` defaults by type.

### ToolLink

The 「联动」 tag, rendered as a `<button>`. `type` (the type of the linked component, which determines the small icon) and `name` are required, `label` defaults to `'联动'`, and you wire up `onClick` yourself.

### TOOL_DRAG_TYPE

`'application/x-molar-tool'`. The type written into `dataTransfer` when dragging from the toolbar; the value is the item `key` converted to a string.

## 5 · Size specs

- **Type icon**: 28 × 28, padding 8, radius 4, background `linear-gradient(322deg, #17191A, #2D3639)`, graphic 12 × 12 #AAAAAA.
- **ToolItem**: height 36, padding 8 × 12, icon-to-text gap 8, icon 16, text 14 / 20; width follows the content, fixed at 126 in the toolbar.
- **Default toolbar**: width 150, height 796 (matches the reference; change it with `style` when needed), background #17191A, 1px #242628 stroke, padding 12 / 0 / 8 / 12, item gap 4, radius 16 on the two left corners.
- **Divider**: 126 × 1, #242628, vertical margin 8.
- **Dragging**: the item following the cursor has the same width as the original item, keeps the grab point from when it was pressed, `z-index` 700 (above dialogs, popovers, Toast, and Tooltip).
- **Single-component container**: 475 × 180 (min height), padding 8 × 32, content centered, gap 8; type icon 28 + gap 16 + title / subtitle 12 / 20.
- **Link tag**: height 24, padding 6 × 12, radius 8, background #006AFF@20%; 「联动」 #006AFF, divider 1 × 12, small icon 12 + name #51A2FF.
- **Container**: width 475, radius 8, 1px #323638 (selected #51A2FF); header height 32, padding 4 × 8, background #242628; drag icon slot 32 × 32 (icon 16), name 12 #AAAAAA, close 24 × 24 (× icon 24, cross 6 × 6 #5C5C63, hover background rgba(136,148,174,.1), cross #F2F2F2); content area min height 180, background #0B0D0E.
- **Canvas**: background #17191A, padding 8, column gap 4; each column 1px #323638, radius 8, containers in a column share the height equally, components separated by 1px #242628.
- **Drop indicators**: blue lines / green bars are both 2px and span the full column width horizontally; blue #51A2FF, green #44DAB9.
- **Resize edges**: draggable area 8px (10px between columns), centered over the edge; blue line 2px #51A2FF, spanning the whole edge, appears on hover / drag / keyboard focus.
- **Preview card**: when used on its own, width 550, radius 4, 1px #242628. Name row height 32, padding 4 × 8, background #17191A, 1px #242628 bottom border; icon slot 24 (icon 12 #F2F2F2) + gap 4 + name 12 / 20 #F2F2F2. Content area background #0B0D0E, min height 64, padding 16 × 8; text 14 / 20 #F2F2F2; image height 64, proportional; PDF height 360; audio content area height 237.
- **Preview canvas**: container min height 128, component min height 96, 1px #242628 between components.
- **Name row of the edit card**: same as the preview name row (height 32, #17191A, 1px #242628 bottom border), attached to the top of the card; the card's top padding becomes 40, and the placeholder content is centered in the remaining area.

## 6 · Don't

- Do not add `dragging` to toolbar items yourself; `Toolbar` toggles it on its own when dragging starts and ends.
- Do not leave out `preventDefault()` in the drop zone's `onDragOver`, or the browser will not allow dropping.
- Do not change the color or background of type icons; all 6 types share one appearance.
- Do not use `ToolTypeIcon` as a button; it is display only. Use `ToolItem` for clickable items.
- Do not use duplicate keys in the layout (components, containers, and columns share one key space); linking and drag and drop both find elements by key.
- Do not wrap `ToolCanvas` in your own `onDrop` to change the layout; layout changes go only through `onChange`.
- Do not manually pass `ghost` / `swap` to `ToolComponent` to create drag effects; the canvas toggles them itself. These two states are only for static display.
- Do not save a separate copy of the layout for preview. Edit and preview use the same `value` and only switch `mode`, so settings such as show title and adjusted sizes are not lost.
- Do not hard-code widths and heights for columns / containers / components; sizes use `size` in the layout, and the canvas allocates them proportionally.
