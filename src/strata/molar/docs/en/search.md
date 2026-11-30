# Search

Keyword search in the toolbar of list pages. Figma Search `2074:9531`.

## 1 · Import

```tsx
import { Search } from '@molar/design-system';
```

## 2 · Usage

```tsx
<Search value={keyword} onChange={(e) => setKeyword(e.target.value)} onSearch={runSearch} />
<Search variant="fill" placeholder="搜索成员" />
<Search disabled />
```

- When there is content, a clear button appears on the right; clicking it clears the content and keeps focus in the input. Clearing triggers one `onChange` (with value `''`) and `onClear`.
- Pressing Enter triggers `onSearch`. Enter pressed while choosing a candidate in a Chinese input method does not trigger it.
- The default width is 255; change it with `style={{ width }}`.

## 3 · Which variant to use

| `variant` | Figma Type | Hover | Focus | Where to use |
|---|---|---|---|---|
| `outline` (default) | Outline | Border #51A2FF 50% | Border #006AFF 80%, magnifier turns #F2F2F2 | Page toolbars |
| `fill` | Fill | No border shown; magnifier and placeholder text turn #F2F2F2 | No border shown; magnifier turns #F2F2F2 | Inside dark panels, places where no border is needed |

## 4 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'outline' \| 'fill'` | `'outline'` | See section 3 |
| `value` | `string` | — | Controlled value |
| `defaultValue` | `string` | — | Uncontrolled initial value |
| `onChange` | `(e: ChangeEvent<HTMLInputElement>) => void` | — | Fires on input and on clear |
| `onSearch` | `(value: string) => void` | — | Fires on Enter |
| `onClear` | `() => void` | — | Fires after the clear button is clicked |
| `placeholder` | `string` | `'搜索任务 ID、名称或创建人'` | Placeholder text |
| `disabled` | `boolean` | `false` | 40% opacity, not clickable |
| `className` / `style` | | | Applied to the outer 255×32 container |
| Other | `InputHTMLAttributes` | | Passed through to the inner `input`; `ref` also points to the `input` |

## 5 · Size specs

255×32 · padding 6×12 · gap 6 · background #0B0D0E · corner radius 8 · no visible border at rest. Magnifier 14×14 #8894AE. Text 12/18 #F2F2F2, placeholder #8894AE, caret #B7BEC9. Clear button 14×14 #AAAAAA.

## 6 · Don't

- Don't put it in a form in place of Input; the search box is only for filtering lists.
- Don't use `value` and `defaultValue` at the same time.
