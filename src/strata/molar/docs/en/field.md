# Field

Adds a label, required asterisk, hint icon, error, and description text to a form control. Figma component set `2312:9835` (Form).

## 1 · Import

```tsx
import { Field, Input } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Field label="节点名称" required>
  <Input placeholder="请输入" />
</Field>

<Field label="节点名称" required description={<span style={{color: 'var(--molar-system-status-error)'}}>最多20字，禁止空格</span>}>
  <Input placeholder="请输入" status="error" />
</Field>

<Field label="账号" type="login">
  <Input placeholder="请输入账号" />   {/* Automatically becomes Fill style */}
</Field>

<Field label="必填" layout="horizontal">
  <Toggle />
</Field>
```

Field can wrap any control, such as Input, Textarea, Checkbox, or Toggle. Clicking the label focuses the control inside (Field generates an id automatically and passes it to the child control).

## 3 · Which type to use

| type | Figma Type | Label color | Input inside | Where to use it |
|---|---|---|---|---|
| `regular` | Regular | #AAAAAA | Outline | Default; ordinary forms such as settings pages and configuration panels |
| `login` | Log in | #F2F2F2 | Automatically becomes Fill, text 12px, placeholder #AAAAAA | Login and sign-up pages |

If you explicitly set `variant` on an Input inside `login`, the value you set takes precedence.

## 4 · Layout

- `vertical` (default): label on top, control below, gap 8.
- `horizontal`: label on the left (fixed width 96), control on the right, gap 12; error and description text follow below the control.

## 5 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` | — | Label text, 14px |
| `required` | `boolean` | `false` | Adds a red `*` (#D44D64) after the label |
| `tooltip` | `boolean \| string` | `false` | Adds a hint icon after the label; when a string is passed, it is used as the hover tooltip |
| `error` | `ReactNode` | — | Red error text below the control (10px). Does not automatically turn the Input red; this is the legacy error-line-below capability, and new pages should choose according to the rules below; for the appearance, use `status="error"` |
| `description` | `ReactNode` | — | Grey description text below the control (10px, #5C5C63) |
| `layout` | `'vertical' \| 'horizontal'` | `'vertical'` | Label on top / on the left |
| `type` | `'regular' \| 'login'` | `'regular'` | See section 3 |
| `htmlFor` | `string` | Generated automatically | The id of the control the label is associated with. If omitted, it is generated automatically and passed to the child control |
| `children` | `ReactNode` | — | Form control |

All other `<div>` attributes are passed through to the outer element.

## 6 · Don't

- Do not write another label of your own outside Field, and do not put multiple controls into the same Field; one Field corresponds to one control.
- New pages are no longer required to set both Field.error and Input.status. Follow the [approved error display rules](../../../references/audit/input-state-rules.md): for a related persistent hint, its original text turns red, while unrelated hints keep their original color; an empty value with no hint gets only a red stroke, and content errors use a real Tooltip. None of these add an error line below, and the input text / placeholder text keep their original color.
