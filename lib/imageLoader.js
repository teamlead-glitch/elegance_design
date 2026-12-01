// Custom next/image loader for the static export.
// Images in /public/images are pre-generated as WebP width variants:
//   banners/*   → name-640|1080|1600|2400.webp
//   everything  → name-480|960|1600.webp
// next/image builds the srcset; this picks the smallest variant that covers the requested width.
const SMALL = [480, 960, 1600];
const WIDE = [640, 1080, 1600, 2400];
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function imageLoader({ src, width }) {
  if (!src.startsWith('/images/') || !src.endsWith('.webp')) return BASE + src;
  const list = src.startsWith('/images/banners/') ? WIDE : SMALL;
  const w = list.find((x) => x >= width) || list[list.length - 1];
  return BASE + src.replace(/\.webp$/, '-' + w + '.webp');
}
