# ToolHeader

The full toolbar at the top of the tool edit page. Figma `Frame 2090054615` (`2178:26403`). Comparison page: “Tool Header 工具栏（1400×52）” (Tool Header toolbar (1400×52)) in `reference/examples/_accept-tool.html`.

On the left are back, the title, and the 填充 (Fill) / 瀑布 (Waterfall) switch; on the right are icon actions, the preview toggle, and the “应用布局” (Apply layout) primary button.

## 1 · Import

```tsx
import { ToolHeader } from '@molar/design-system';
import type { ToolHeaderProps, ToolHeaderAction } from '@molar/design-system';
```

## 2 · Usage

```tsx
// The full bar, same as Figma (four default icon actions + preview + apply layout)
const [layout, setLayout] = useState('填充');
const [preview, setPreview] = useState(false);
<ToolHeader
  title="问卷设置"
  tabs={['填充', '瀑布']}
  activeTab={layout}
  onTabChange={setLayout}
  preview={preview}
  onPreviewChange={setPreview}
  onBack={() => history.back()}
  onAction={(key) => {
    // key: 'upload' | 'download' | 'reset' | 'delete'
  }}
  onPrimaryClick={applyLayout}
/>

// Custom icon actions (16 icons; add small for 12 icons)
<ToolHeader
  title="问卷设置"
  actions={[
    { key: 'upload', icon: <UploadIcon />, label: '上传', onClick: upload },
    { key: 'reset', icon: <ResetIcon />, label: '重置', small: true, disabled: !dirty },
  ]}
/>

// Waterfall mode (Figma 754:5701): after 填充 / 瀑布 comes a canvas height group − 1.8x + | 适应 (Fit)
<ToolHeader
  title="问卷设置"
  tabs={['填充', '瀑布']}
  activeTab="瀑布"
  heightScale={scale}            // Pass only in waterfall mode; 1.0–3.0, step 0.1
  onHeightScaleChange={setScale}
  fit={fit}                      // Fit: scales the whole canvas to one screen; clickable only when scale > 1
  onFitChange={setFit}
/>

// Empty canvas (Figma 625:45182): delete and preview disabled
<ToolHeader title="问卷设置" disabledActions={['delete']} previewDisabled />

// Left half only: hide icons, preview, and the primary button
<ToolHeader title="问卷设置" actions={[]} previewLabel={null} primaryText={null} />
```

## 3 · Which to use / states

| Part | Behavior |
|---|---|
| Back | Arrow #8894AE + text #F2F2F2; arrow turns #F2F2F2 on hover |
| 填充 / 瀑布 | Single choice, switching as smoothly as Switcher: the #242628 block slides to the selected item in .22s, selected text #FFF; unselected text turns #F2F2F2 on hover |
| Icon actions | #AAAAAA by default; on hover background rgba(136,148,174,.1), icon #F2F2F2 (same as IconButton `default`) |
| Delete | Icon turns #D44D64 on hover; when disabled 50%, icon #5C5C63, no change on hover |
| Preview disabled | `previewDisabled`: whole block 50%, text #5C5C63, toggle not clickable (when the canvas is empty) |
| Canvas height (waterfall) | − / + step 0.1; the corresponding button is disabled at 1.0 / 3.0; value 12 / 20 500 #FFF; Fit is clickable when > 1.0, icon #51A2FF when on |
| Preview | Clicking either the toggle or the “预览” (Preview) text toggles it |
| Apply layout | Switches to the brand hover color on hover, returns to #006AFF when pressed; 50% opacity and not clickable when `primaryDisabled` |
| Keyboard focus | Back / switch / primary button show a 2px brand focus ring |

- Without `tabs` there is no switch; when `title` is not passed, the vertical divider after back is not shown either.
- Any of the three right-side blocks (icons, preview, primary button) can be hidden; the divider appears only when both the icon group and a following block are present.

## 4 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `backLabel` | `ReactNode \| null` | `'返回'` | `null` hides back |
| `onBack` | `(e) => void` | — | Back click |
| `title` | `ReactNode` | — | Title, such as `问卷设置` |
| `tabs` | `Array<string \| ToolHeaderTab>` | — | `{ key, label, disabled? }`; a string is equivalent to `{ key: s, label: s }` |
| `activeTab` / `defaultActiveTab` / `onTabChange` | `string` | First item | Current switch item, controlled / uncontrolled |
| `actions` | `ToolHeaderAction[]` | Upload / download / reset / delete | `{ key, icon, label, small?, disabled?, danger?, onClick? }` (`danger`: turns red on hover; the default delete has it); `[]` hides them |
| `onAction` | `(key: string) => void` | — | Any icon action clicked; called after the action's own `onClick` |
| `disabledActions` | `string[]` | — | Keys of actions to disable, such as `['delete']` |
| `previewDisabled` | `boolean` | `false` | Preview disabled |
| `heightScale` / `onHeightScaleChange` | `number` | — | Waterfall canvas height; this control group is shown only when passed |
| `heightScaleMin` / `heightScaleMax` | `number` | `1` / `3` | Range |
| `fit` / `onFitChange` | `boolean` | `false` | Fit |
| `previewLabel` | `ReactNode \| null` | `'预览'` | `null` hides the preview toggle |
| `preview` / `defaultPreview` / `onPreviewChange` | `boolean` | `false` | Preview toggle, controlled / uncontrolled |
| `primaryText` | `ReactNode \| null` | `'应用布局'` | `null` hides the primary button |
| `primaryIcon` | `ReactNode \| null` | `<WidgetIcon />` | Primary button icon (14); `null` for no icon |
| `primaryDisabled` | `boolean` | — | Disables the primary button |
| `onPrimaryClick` | `(e) => void` | — | Primary button click |
| `className` / `style` | | | Applied to the outer `div`; set the width with `style` or the outer layout |

Keys of the default actions: `'upload' | 'download' | 'reset' | 'delete'` (type `ToolHeaderDefaultActionKey`).

## 5 · Size specs

- **Overall**: height 52, padding 12 × 20, background #17191A, corner radius 16, left and right groups justified to both ends. Figma width 1400; the component itself has no fixed width.
- **Each group**: 16 between elements; vertical divider 1 × 12 #5C5C63.
- **Back**: arrow 16 (#8894AE) + gap 10 + text 12 / 18 #F2F2F2.
- **Title**: 12 / 20 #FFF.
- **填充 / 瀑布**: outer frame background #101112, corner radius 8, padding 4, gap 4; each item height 28, padding 4 × 16, corner radius 8, text 12 / 20 #8894AE.
- **Icon actions**: buttons 24 × 24, corner radius 8, 4 apart; icons 16 (reset 12), #AAAAAA.
- **Preview**: height 32, padding 6 × 12, background #242628, corner radius 8; text 12 / 20 #F2F2F2 + gap 8 + Toggle.
- **Canvas height (waterfall)**: background #101112, corner radius 8, padding 4, gap 8; − / + / Fit buttons 24 × 24 (icon lines 1px #AAAAAA, Fit icon 12); 8 between value and buttons; vertical divider 1 × 12 #5C5C63.
- **Apply layout**: height 32, padding 6 × 12, corner radius 8, background #006AFF; icon 14 + gap 4 + text 12 / 18 #F2F2F2.

## 6 · Don't

- Don't use it as a general page header bar. Use `Header` for the product's top navigation; this bar belongs only on the tool edit page.
- Don't stuff buttons with text into `actions`. Only 24 × 24 icon buttons go here; put text actions in the primary button or in the page.
- Don't add two primary buttons. If a second action is needed, put it in the icon actions.
- Don't assemble `.m-toolhdr__tab` yourself for other switches; use `Switcher` or `Tabs` for switches elsewhere.
- Don't omit the `label` of icon actions; the buttons have no visible text, so screen readers depend on it.
