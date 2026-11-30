# Questionnaire

The questionnaire component on the tool edit page. `Type=Component - Questionnaire` in the Figma Tool Container set: Preview `2195:27562`, Edit `2195:27877`. Comparison page: “Tool Container · Questionnaire” in `reference/examples/_accept-tool.html`.

## 1 · Import

```tsx
import { Questionnaire } from '@molar/design-system';
import type { Question, QuestionnaireValue } from '@molar/design-system';
```

## 2 · Usage

```tsx
// Question data: single choice / multiple choice / fill-in; sub-questions go in children, trigger holds the parent question's option key
const questions: Question[] = [
  {
    key: 'clear',
    title: '图像是否清晰？',
    options: [
      { key: 'yes', label: '清晰' },
      { key: 'no', label: '不清晰' },
    ],
    children: [
      {
        key: 'why',
        title: '不清晰的原因',
        type: 'multiple',
        trigger: 'no', // Appears only when 「不清晰」 (Not clear) is selected; numbered Q1.1
        options: [
          { key: 'blur', label: '模糊' },
          { key: 'dark', label: '过暗' },
        ],
      },
    ],
  },
  { key: 'note', title: '备注', type: 'text' },
];

// Edit: shows question-type pills; clicking a card selects it (#51A2FF stroke); all sub-questions are expanded, not indented
const [selected, setSelected] = useState<string | null>(null);
<Questionnaire name="questionnaire_1" questions={questions} selectedKey={selected} onSelect={setSelected} />

// Preview: options can be checked / filled in; sub-questions appear when their trigger option is selected, indented 24
const [answers, setAnswers] = useState<QuestionnaireValue>({});
<Questionnaire name="questionnaire_1" mode="preview" questions={questions} value={answers} onChange={setAnswers} />
// answers looks like { clear: 'no', why: ['blur'], note: '…' }

// Display title off: no name row (pairs with the side 「容器设置 · 展示标题」 (Container settings · Display title) switch)
<Questionnaire name="questionnaire_1" mode="preview" showName={false} questions={questions} />

// Sub-question block from Figma: title + two cells 160 tall
{ key: 'q1-1', title: '子级问题', trigger: 'o1', cells: ['Markdown源码', 'Markdown示例'] }
```

## 3 · Which to use / states

| Mode | Pill | Options | Sub-questions | Clicking a card |
|---|---|---|---|---|
| `edit` (default) | Shows 单选 (Single choice) / 多选 (Multiple choice) / 填空 (Fill-in) | Empty boxes shown only, cannot be checked | All shown, not indented | Selects that card (#51A2FF stroke) |
| `preview` | Not shown | Single choice = radio behavior, multiple choice = checkbox behavior; fill-in = input box | Shown only when the trigger option is selected, indented 24 | Nothing |

| Question type `type` | Edit pill | Preview behavior |
|---|---|---|
| `single` (default) | 单选 | Click an option to select it; clicking another switches |
| `multiple` | 多选 | Each option is checked / unchecked independently |
| `text` | 填空 | Small Outline input box, placeholder “请输入” (Please enter) |

| Option box | Color |
|---|---|
| Unselected | #5C5C63 empty box |
| Pressed | #51A2FF |
| Selected | rgba(0,106,255,.8) solid + white check |
| Selected hover | #006AFF |

- Sub-question numbers are calculated automatically from the tree: `Q1`, `Q1.1`, `Q1.2`, `Q2`…
- A sub-question's gray description defaults to “由Q1选择「<选项文字>」触发” (Triggered by selecting “<option text>” in Q1); write `description` to override it.
- After the parent question's choice changes, answers to sub-questions that no longer meet their trigger condition (and to the sub-questions below them) are removed from `value`.
- To show sub-questions directly in Preview the way Figma does, pass `showAllChildren`.

## 4 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `ReactNode` | Required | Header name, such as `questionnaire_1` |
| `showName` | `boolean` | `true` | Display title. When `false`, the header is not rendered and 8 is left above the first question card; the name is still used as the `aria-label` |
| `questions` | `Question[]` | Required | Question tree |
| `mode` | `'edit' \| 'preview'` | `'edit'` | See the table above |
| `selectedKey` | `string \| null` | — | Edit controlled selection |
| `defaultSelectedKey` | `string \| null` | `null` | Edit uncontrolled initial selection |
| `onSelect` | `(key: string) => void` | — | Edit card click (or Enter / Space after focusing) |
| `value` | `QuestionnaireValue` | — | Preview controlled answers |
| `defaultValue` | `QuestionnaireValue` | `{}` | Preview uncontrolled initial answers |
| `onChange` | `(value) => void` | — | Fires on every answer in Preview, passing the full set of answers |
| `showAllChildren` | `boolean` | `false` | In Preview, show all sub-questions regardless of trigger conditions |
| `textPlaceholder` | `string` | `'请输入'` | Placeholder for the fill-in input box |
| `className` / `style` | | | Applied to the outer `div` |

```ts
interface Question {
  key: string;                 // Unique across the whole tree
  title?: ReactNode;           // Defaults to 「未命名问题」 (Untitled question)
  type?: 'single' | 'multiple' | 'text'; // Defaults to single
  options?: { key: string; label: ReactNode }[];
  cells?: ReactNode[];         // Replaces options with a two-cell area (sub-question block); strings are drawn in the #8894AE label style
  children?: Question[];       // Sub-questions
  trigger?: string;            // Sub-question: which parent option triggers it; omitted = always shown
  description?: ReactNode;     // Gray description after the number
}
type QuestionnaireValue = Record<string, string | string[] | undefined>; // string for single choice/fill-in, string[] for multiple choice
```

## 5 · Size specs

- **Overall**: default width 459 when displayed standalone; inside a page slot it can stretch and shrink with the available width. Corner radius 8, 1px #242628, bottom padding 8, 8 between header and content.
- **Display title off**: no header; top and bottom padding are both 8.
- **Header**: height 32, padding 4 × 8, background #17191A, bottom border 1px #242628; icon slot 24 (icon 12, #F2F2F2) + name 12 / 20 #F2F2F2.
- **Content**: left and right padding 8, 8 between cards.
- **Question card**: padding 8, gap 8, background #101112, 1px #242628, corner radius 8; selected stroke #51A2FF.
- **Number row**: `Q1` 12 / 20 #F2F2F2; description 12 / 20 #8894AE; pill height 20, padding 0 × 8, corner radius 12, background #242628, text 10 #F2F2F2.
- **Options**: row gap 4; box slot 16 (shape 14) + gap 6 + text 12 / 18 #AAAAAA.
- **Sub-question block**: two cells split the width equally, each 160 tall, padding 8 × 12, background #101112, 1px #242628; label 12 / 20 #8894AE. Indented 24 in Preview.

## 6 · Don't

- Don't let two questions (including sub-questions) share the same `key`; answers and selection are both stored by key.
- Don't expect checking in Edit mode; Edit only shows the structure. Switch to `preview` to try answering.
- Don't put the number in `title` (such as “Q1 图像是否清晰” (Q1 Is the image clear)); the component calculates numbers from the tree.
- Don't give a sub-question a `trigger` with an option key the parent question doesn't have; it will then never appear in Preview.
- Don't globally override questionnaire styles. The parent decides the slot width; when it needs to fill the slot, pass `style={{ width: '100%', minWidth: 0 }}` to that `Questionnaire`, without changing the internal question cards, options, or states.
