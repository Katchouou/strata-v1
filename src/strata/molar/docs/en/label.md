# Label

Displays short text such as status, current node, or tool type in tables or cards. Figma Table Label `2850:48564` / `2151:31860`.

## 1 · Import

```tsx
import { Label } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Label type="node-status" status="active" />            {/* ● 进行中 (In progress) */}
<Label type="current-node" status="review" />           {/* 审核 (Review) + orange node icon */}
<Label type="tool-type" status="point-cloud" />         {/* 点云3D (3D point cloud) color-block label */}
<Label type="text-content" status="label">帕梅拉</Label> {/* Blue light-background label */}
<Label type="text-content">普通灰字</Label>
```

When `children` is not passed, the default text is shown (see section 3); when it is passed, it replaces the default text, and the color and icon stay the same.

## 3 · Which type to use

| `type` | `status` values → default text | Style | Where to use it |
|---|---|---|---|
| `node-status` | `active` 进行中 (In progress) · `not-started` 未开始 (Not started) · `completed` 已完成 (Completed) · `paused` 已暂停 (Paused) · `ended` 已结束 (Ended) | 6×6 rounded color dot + #F2F2F2 text | Task status column |
| `current-node` | `annotation` 标注 (Annotation) · `internal-review` 标注内审 (Annotation internal review) · `review` 审核 (Review) · `acceptance` 验收 (Acceptance check) · `passed` 合格 (Passed) | 14×14 node icon + #F2F2F2 text | Current node column |
| `tool-type` | `image` 图像 (Image) · `text` 文本 (Text) · `audio` 音频 (Audio) · `point-cloud` 点云3D (3D point cloud) | Height 24 light-background label, 14 icon + colored text | Tool / data type column |
| `text-content` | `rest` (default) · `label` | `rest` is plain #AAAAAA text; `label` is a blue light-background label | Free text such as names and tags; `children` must be passed |

Dot colors: 进行中 #006AFF · 未开始 #AAAAAA · 已完成 #1E9F56 · 已暂停 #AE7929 · 已结束 #5C5C63.

## 4 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'node-status' \| 'current-node' \| 'tool-type' \| 'text-content'` | Required | See section 3 |
| `status` | Depends on `type`, see section 3 | Defaults to `'rest'` for `text-content`, required otherwise | Status |
| `children` | `ReactNode` | Default text | Replaces the default text |
| `className` / `style` | | | Applied to the outer `span` |

## 5 · Size specs

- **node-status / current-node / text-content rest**: font size 12 / line height 18, icon-to-text gap 6.
- **tool-type / text-content label**: height 24, padding 4×8, radius 8, icon-to-text gap 4, font size 12 / line height 16; text is the main color at 80% opacity, background at 8% opacity (image #51A2FF · text #D49F55 · audio #AA7FD5 · point cloud #44DAB9).

## 6 · Don't

- Do not use Label as a button; it has no interactive states.
- Do not assemble color dots yourself or change colors; status colors are determined by `status`.
