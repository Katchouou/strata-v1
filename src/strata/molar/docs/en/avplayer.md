# AVPlayer

Preview of the audio / video component on the tool editing page. It is `Component Preview` (`2878:52760`) in the Figma Tool Container set. Reference page: 「Tool Container · Component Preview（Audio / Video 播放器）」 (Tool Container · Component Preview (Audio / Video player)) in `reference/examples/_accept-tool.html`.

The styling matches Figma, and all buttons are functional: internally it plays media with native `<audio>` / `<video>`.

## 1 · Import

```tsx
import { AVPlayer } from '@molar/design-system';
import type { AVPlayerProps } from '@molar/design-system';
```

## 2 · Usage

```tsx
// Audio: play / pause · mute · reset (back to 0 s) · playback speed
<AVPlayer name="Audio_1" src="/media/clip.m4a" />

// Video: picture on top, control bar below; play / pause · mute · loop · fullscreen · playback speed; clicking the picture also plays / pauses
<AVPlayer type="video" name="Video_1" src="/media/clip.mp4" poster="/media/clip.jpg" />

// Controlled playback speed / loop / mute
const [speed, setSpeed] = useState(1);
<AVPlayer type="video" name="Video_1" src={url} speed={speed} onSpeedChange={setSpeed} />

// External control: get the native element
const media = useRef<HTMLMediaElement>(null);
<AVPlayer name="Audio_1" src={url} mediaRef={media} onTimeChange={(t) => console.log(t)} />
media.current?.play();

// Show title turned off: omit the name row (pairs with the side panel 「容器设置 · 展示标题」 (Container settings · Show title) switch)
<AVPlayer name="Audio_1" src={url} showName={false} />

// Change the time text (default 「3.25 / 12s」)
<AVPlayer name="Audio_1" src={url} formatTime={(c, d) => `${c.toFixed(1)}s / ${d.toFixed(1)}s`} />
```

## 3 · Which one to use / States

| `type` | Buttons (left to right) | Content area |
|---|---|---|
| `audio` (default) | Play / pause · volume · reset · playback speed | Empty; the control bar sits at the bottom |
| `video` | Play / pause · volume · loop · fullscreen · playback speed | The video picture fills all the space above the control bar |

| Control | Behavior |
|---|---|
| Play / pause | Shows ▶ when paused and ‖ when playing |
| Volume | Toggles mute; when muted, the icon changes to a speaker with × |
| Reset (audio) | Jumps back to 0 s without changing play / pause |
| Loop (video) | When on, the icon is #51A2FF and playback restarts from the beginning after it ends |
| Fullscreen (video) | The whole player enters browser fullscreen; click again or press Esc to exit |
| Playback speed | Opens a dropdown (default 0.5x – 2x, single select with a check mark, width fits the content); closes after a selection |
| Progress bar | Click to seek, press and drag to seek continuously; when focused, ← → ↑ ↓ move 5 seconds each time, Home / End go to the start / end |
| Hover / focus | Button hover background rgba(136,148,174,.1); keyboard focus stroke #51A2FF |

- Without `src`, the buttons can be clicked but do nothing, and the progress bar cannot be focused.
- After `src` changes, the time and progress reset to zero; playback speed / mute / loop are kept.

## 4 · API

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `'audio' \| 'video'` | `'audio'` | See the table above |
| `name` | `ReactNode` | Required | Header name, such as `Audio_1` |
| `fill` | `boolean` | `false` | Fills the parent (used in the canvas preview): no fixed width, no outer stroke; the audio content area is 237 high, video follows the picture aspect ratio |
| `showName` | `boolean` | `true` | Show title. When `false`, the name row is not rendered and the content area adds its own top border and 4 radius; the name is still used as `aria-label` |
| `src` | `string` | — | Media URL |
| `poster` | `string` | — | Video poster |
| `speeds` | `number[]` | `[0.5, 0.75, 1, 1.25, 1.5, 2]` | Playback speed menu |
| `speed` / `defaultSpeed` / `onSpeedChange` | `number` | `1` | Playback speed, controlled / uncontrolled |
| `loop` / `defaultLoop` / `onLoopChange` | `boolean` | `false` | Loop (only takes effect for video) |
| `muted` / `defaultMuted` / `onMutedChange` | `boolean` | `false` | Mute |
| `autoPlay` | `boolean` | — | Plays automatically after loading (the browser may require it to be muted as well) |
| `formatTime` | `(current, duration) => ReactNode` | `「3.25 / 12s」` | Time text on the right |
| `onPlayingChange` | `(playing: boolean) => void` | — | Playback starts / stops |
| `onTimeChange` | `(time: number) => void` | — | During playback and after each seek, in seconds |
| `onEnded` | `() => void` | — | Playback ended (when loop is off) |
| `mediaRef` | `Ref<HTMLMediaElement>` | — | Native `<audio>` / `<video>` |
| `mediaProps` | `MediaHTMLAttributes` | — | Passed to the native element, such as `preload`, `crossOrigin` |
| `className` / `style` | | | Applied to the outer `div` |

## 5 · Size specs

- **Overall**: width 554, radius 4.
- **Show title off**: no header, overall height 348 (the content area's minimum height), content area 1px #242628 on all four sides, radius 4.
- **Header**: height 32, padding 4 × 8, background #17191A, 1px #242628; icon slot 24 (icon 12, #F2F2F2) + gap 4 + name 12 / 20 #F2F2F2.
- **Content area**: minimum height 348, padding 8, background #0B0D0E, 1px #242628 (no top border); gap of 8 between the video picture and the control bar.
- **Control bar**: gap of 8 between the button row and the progress bar, 10 left at the bottom.
  - Play / pause 24 × 24, radius 4, 1px #242628, icon 10.
  - Other buttons 24 × 24, radius 4, 0.75px #242628, icon 12.
  - Playback speed height 24, padding 2 × 8, radius 4, 1px #242628, text 12 / 18 #F2F2F2 + gap 8 + arrow 12.
  - Button gap 8; time 12 / 18 #5C5C63, aligned right.
- **Progress bar**: clickable area height 10; track height 4, radius 22, #17191A; fill #8894AE; thumb 2 × 10 white, radius 999.

## 6 · Don't

- Do not use it as a general-purpose player in other pages. It is the component preview for the tool editing page, with a fixed width of 554.
- Do not pass `loop` to audio expecting it to loop. Audio has no loop button, and `loop` only takes effect for video; if needed, set it directly via `mediaRef`.
- Do not add another layer of native `controls` yourself, or two sets of control bars will appear.
- Do not return very long text from `formatTime`. The time area shares one row with the buttons, and text that is too long squeezes the buttons.
