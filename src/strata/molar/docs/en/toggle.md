# Toggle

Turns a setting on or off; the change takes effect immediately. Figma component sets `2148:2291` (the toggle itself) and `2113:21790` (with label).

## 1 · Import

```tsx
import { Toggle } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Toggle checked={on} onChange={setOn} />
<Toggle defaultChecked />
<Toggle label="预览" />                         {/* Label before */}
<Toggle label="预览" labelPlacement="after" />  {/* Label after */}
<Toggle label="预览" bordered />                {/* Bordered style next to a title */}
<Toggle disabled />
```

`onChange` receives the new state directly, `(checked: boolean) => void`, not an event object.

## 3 · Which to use

| How to write | Figma | Where to use |
|---|---|---|
| `<Toggle />` | Toggle (2148:2291) | In table rows and form items that already have descriptive text next to them |
| `label` | Toggle with Label (2113:21790) | When it needs its own text, such as "预览" (Preview) |
| `label` + `bordered` | Bordered Toggle | Next to a page or panel title, as a small card with background #242628 |

## 4 · States

| State | Appearance |
|---|---|
| Off | Track #5C5C63, knob on the left |
| On | Track #006AFF, knob moves 12px to the right |
| Disabled | Overall opacity 0.5, not clickable |

The labeled Figma version has a Hover variant, but it looks exactly like the default state, so there is no separate hover style.

## 5 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | — | Controlled on/off state |
| `defaultChecked` | `boolean` | `false` | Uncontrolled initial value |
| `onChange` | `(checked: boolean) => void` | — | Fires on toggle; the argument is the new state |
| `disabled` | `boolean` | `false` | Opacity 0.5 |
| `label` | `ReactNode` | — | Text next to the toggle, 12px #F2F2F2, spacing 8 |
| `labelPlacement` | `'before' \| 'after'` | `'before'` | Whether the text is before or after the toggle |
| `bordered` | `boolean` | `false` | Adds an outer frame with background #242628 and corner radius 8 (use together with `label`) |
| `className` / `style` | | | Applied to the outermost element |

Other native `<input type="checkbox">` attributes are passed through (such as `name`, `aria-label`). `ref` points to the inner `<input>`, which has `role="switch"`.

## 6 · Size specs

Track 28×16 fully rounded, padding 2; knob 12×12 #F2F2F2; bordered version height 32, padding 6×12, 10 between text and toggle.

## 7 · Don't

- For options that only take effect after clicking "保存" (Save), use Checkbox; Toggle means the change takes effect immediately.
- Without a `label`, provide an `aria-label`; otherwise screen readers don't know what it controls.
