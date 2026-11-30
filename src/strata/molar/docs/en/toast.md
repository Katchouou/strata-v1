# Toast

A one-line feedback message that briefly appears at the top of the page after an action completes. Figma Toast `2145:24294`.

## 1 · Import

```tsx
import { Toaster, toast } from '@molar/design-system';
```

## 2 · Usage

Place `<Toaster />` **once** at the root of the app; after that, call `toast.xxx()` from anywhere. You don't need to manage the display state yourself.

```tsx
// App.tsx
export function App() {
  return (
    <>
      <Routes />
      <Toaster />
    </>
  );
}

// In any component
toast.success('保存成功');
toast.error('保存失败,请重试');
toast.warning('还有 3 项未填写');
toast.info('已复制到剪贴板');

// loading does not disappear automatically; replace it with the result using the same id
const id = toast.loading('上传中…');
await upload();
toast.success('上传完成', { id });
```

If `toast()` is called without `<Toaster />` in place, the console shows a warning.

## 3 · States

| `status` | Figma Status | Icon | Icon color |
|---|---|---|---|
| `success` | Success | Check circle | #51A2FF |
| `info` | Rest | Info circle | #AAAAAA |
| `error` | Error | Cross circle | #D44D64 |
| `warning` | Warning | Exclamation circle | #FFA314 |
| `loading` | Loading | Clock circle (static, does not spin) | #AAAAAA |

## 4 · Position and duration

Centered at the top of the page, 24px from the top; multiple toasts stack from top to bottom with 8px spacing. Normal states disappear automatically after 3 seconds; `loading` does not disappear by default and needs `toast.close(id)` or replacement with the same `id`. Clicking ✕ closes it immediately.

## 5 · API

### toast

| Method | Description |
|---|---|
| `toast.success(content, options?)` | Returns an id |
| `toast.info(content, options?)` | Returns an id |
| `toast.error(content, options?)` | Returns an id |
| `toast.warning(content, options?)` | Returns an id |
| `toast.loading(content, options?)` | Returns an id; does not disappear automatically by default |
| `toast.close(id)` | Closes one toast |
| `toast.closeAll()` | Closes all toasts |

### options

| Field | Type | Default | Description |
|---|---|---|---|
| `duration` | `number` | `3000`; `0` for loading | Milliseconds; `0` means it does not disappear automatically |
| `closable` | `boolean` | `true` | Whether to show ✕ |
| `id` | `string` | Generated automatically | Passing an existing id replaces that toast in place |

### `<Toast>` (for static display)

In pages, use `toast()`. Use `<Toast>` only when the toast needs to be drawn in a fixed position (such as docs or examples).

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `'success' \| 'info' \| 'error' \| 'loading' \| 'warning'` | `'info'` | |
| `showIcon` | `boolean` | `true` | Figma "Icon before" |
| `closable` | `boolean` | `true` | Figma "Icon after" |
| `onClose` | `() => void` | — | Clicking ✕ |
| `children` | `ReactNode` | — | Text, single line |

## 6 · Size specs

Height 36 · padding 8×24 · corner radius 8 · background #2D3036 · shadow 0 8 8.3 rgba(16,17,18,.22) · icon 16, 6 from the text · text 14/#F2F2F2 · ✕ 12/#AAAAAA, 12 from the text.

## 7 · Don't

- Write only one short sentence, with no line breaks; when the user needs to make a decision, use a [Dialog](../dialog/index.md).
- Put form field errors below the field (Field `error`); don't show them with a toast.
- Don't use `toast.error` for predictable validation problems; it is for failed actions.
