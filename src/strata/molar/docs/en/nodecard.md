# NodeCard

A single node on the workflow canvas. Figma Node Card `2073:5449`, state icon Node Card icon `2046:4582`.

## 1 · Import

```tsx
import { NodeCard, NodeCardIcon, NodeFlow } from '@molar/design-system';
```

## 2 · Usage

```tsx
// Editable card: state icon + name + delete button shown on hover, team bar below
<NodeCard type="annotation" name="标注" onDelete={() => remove('annotation')} />
<NodeCard type="review" name="专家审核" team="整数团队123" selected />

// Compact card: start / end of the flow, text only
<NodeCard compact name="原始数据" />

// Vertical flow: connectors are inserted automatically between children
const [selected, setSelected] = useState<string | null>(null);
<NodeFlow>
  <NodeCard compact name="原始数据" />
  <NodeCard
    type="annotation"
    name="标注"
    selected={selected === 'annotation'}
    onClick={() => setSelected('annotation')}
  />
  <NodeCard compact name="完成" />
</NodeFlow>
```

You control the selected state: the component only draws the blue frame based on `selected`. The reference page uses single selection: clicking the same card deselects it, and clicking empty space clears the selection. See playground `NodeCardDemo` for how it is done.

## 3 · Which to use / states

| Style | How to write | Size | Where to use |
|---|---|---|---|
| Editable | `type` + `name` | 160 × 80 (Figma 160 × 78 + 1px transparent border) | Processing nodes such as annotation, internal review, review, and acceptance check |
| Default (compact) | `compact` + `name` | Height 42, min width 84, widens with the text | Start and end of the flow: “原始数据” (Raw data) / “完成” (Done) |

**State icon `type`**

| `type` | Name | Icon color | Background |
|---|---|---|---|
| `annotation` | Annotation | #006AFF | #006AFF 20% |
| `internal-review` | Internal review | #AA7FD5 80% | #AA7FD5 20% |
| `review` | Review | #D49F55 80% | #D49F55 20% |
| `acceptance` | Acceptance check | #44DAB9 80% | #44DAB9 20% |

Using the icon on its own: `<NodeCardIcon type="review" />`.

**States** (apply to both styles)

| State | How to write | Effect |
|---|---|---|
| Rest | Default | No visible border |
| Hover | Mouse hover (for static display use `className="is-hover"`) | Border #5C5C63, delete button appears |
| Active / Selected | `selected` | Border rgba(0,106,255,.8) |
| Read only | `readOnly` | Whole card at opacity .4; changes styling only, clicking and deleting still work |

The delete button is rendered only when `onDelete` is passed. It is normally transparent and shows when the card is hovered. Clicking delete does not trigger the card's `onClick`.

## 4 · API

### NodeCard

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `ReactNode` | Required | Node name; in a compact card it is the card's entire text |
| `type` | `'annotation' \| 'internal-review' \| 'review' \| 'acceptance'` | Required for editable cards | State icon |
| `compact` | `boolean` | `false` | Compact card (start/end node); no icon, team bar, or delete button |
| `team` | `ReactNode` | `'暂无团队'` | Team bar text (editable cards only) |
| `selected` | `boolean` | `false` | Blue selected border |
| `readOnly` | `boolean` | `false` | Opacity .4 |
| `onDelete` | `(e) => void` | — | Delete button is shown only when this is passed (editable cards only) |
| `deleteLabel` | `string` | `'删除节点'` | aria-label / title of the delete button |
| `onClick` / `className` / `style` etc. | `div` attributes | | Applied to the card's outer element |

### NodeCardIcon

| Prop | Type | Description |
|---|---|---|
| `type` | Same as above | Required |
| `className` / `style` | | Applied to the `span` |

### NodeFlow

| Prop | Type | Description |
|---|---|---|
| `children` | `NodeCard` elements | Arranged top to bottom; a connector is inserted automatically between each two adjacent cards |
| `className` / `style` | | Applied to the outer `div` |

## 5 · Size specs

- **Editable card**: width 160, padding 12 × 8, corner radius 12, row gap 8, background #101112, 1px border (transparent at rest).
- **Title row**: 6 between icon and name, font size 12 / line height 18, #F2F2F2; long names are truncated with an ellipsis.
- **Delete button**: 20 × 20, corner radius 6, padding 4, 12px trash icon; background rgba(136,148,174,.1) when the button is hovered.
- **Team bar**: height 26, padding 4 × 8, corner radius 8, background #17191A, 6 between the 12px user icon and the text.
- **State icon**: 20 × 20, corner radius 6, padding 4, icon 12.
- **Compact card**: height 42, min width 84, padding 12 × 18, corner radius 16, text centered.
- **Connector**: 1 × 60, #323638, with a 5 × 5 dot at each end.

## 6 · Don't

- Don't use `readOnly` as a substitute for disabled: it only lowers opacity and does not block clicks. When actions must be prevented, don't pass `onClick` / `onDelete` yourself.
- Don't put icons or team info on compact cards; start/end nodes contain text only.
- Don't build connectors yourself; wrap the cards in `NodeFlow`.
- Don't change state icon colors; the color is determined by `type`.
