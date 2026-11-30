/**
 * Strata patch: Vite resolves `import x from './a.svg'` to a URL string; Next.js resolves it to
 * `{ src, width, height }`. Accept both so `<img src>` works in either host.
 */
export const assetUrl = (asset: unknown): string =>
  typeof asset === 'string' ? asset : (asset as { src: string }).src;
