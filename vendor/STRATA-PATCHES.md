# Vendored packages and local patches

`vendor/molar-design/` is the Molar component library from
`molar-library-design-skill-v10-distribution/components/molar-design` (kit 0.1.14), without
`node_modules/`, `dist/`, `evaluations/` and `reference/`. The site imports it as
`@molar/design-system` through the tsconfig path alias.

`vendor/strata-ui-skill/` holds the kit's `README.md`, `manifest.json`, `skill/` and `scripts/`,
read by the Guide and Foundations pages.

## Patches to the library (type-only or host CSS; no visual or behavior change)

The site runs React 19 types; the library targets React 18. These edits only satisfy the newer
types and also compile under React 18:

- `src/utils/floating.tsx`: `RefObject<HTMLElement>` → `RefObject<HTMLElement | null>`.
- `src/components/dropdown/Dropdown.tsx`, `src/components/tooltip/Tooltip.tsx`: cast `children`
  to `ReactElement<Record<string, unknown>>` before `cloneElement` with aria props.
- `src/components/tool/ToolCanvas.tsx`, `src/components/tooltip/Tooltip.tsx`:
  `useRef<number>()` → `useRef<number | undefined>(undefined)`.
- `src/components/dropdown/Menu.tsx`, `src/components/tool/Tool.tsx`: `Key` casts and
  `String(row.key)` in a template literal.
- `playground/demos/DropdownDemo.tsx`: `JSX.Element` → `React.JSX.Element`.

SVG imports (Next.js resolves `import x from './a.svg'` to `{ src }`, Vite to a string; without
this the in-tool header and toolbar icons, the side panel restore icon, the review input
buttons and the player replay icon render blank):

- New `src/utils/asset.ts` exports `assetUrl()`, which accepts either shape.
- `src/components/intool/InTool.tsx`, `src/components/sidepanel/CollapsibleToolSidePanel.tsx`,
  `src/components/reviewinput/ReviewInput.tsx`, `src/components/avplayer/AVPlayer.tsx`:
  `<img src={x}>` → `<img src={assetUrl(x)}>`.

Host CSS:

- `src/styles/index.css` no longer imports `fonts.css` (Google Fonts) and `base.css`. It imports
  `tokens.css` and the new `scoped-base.css`, which applies base.css's rules only inside
  `.molar-scope` and the library's portal roots, so the light docs site keeps its own styles.
  Inter is self-hosted in `public/fonts/inter/`.

## Updating the library

1. Replace `vendor/molar-design/` with the new snapshot (same exclusions).
2. Re-apply the patches above, or keep them if the new version already compiles under React 19.
3. Re-translate any changed `index.md` into `src/strata/molar/docs/en/<component>.md`.
4. Run `npm run check`.
