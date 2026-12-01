/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // Sub-folder hosting (e.g. /design) — set in .env.production; dev runs at the root.
  ...(basePath ? { basePath } : {}),
  // Static export can't use the built-in optimizer, so a custom loader serves
  // pre-sized WebP variants from /public/images (see lib/imageLoader.js).
  images: {
    loader: 'custom',
    loaderFile: './lib/imageLoader.js',
    deviceSizes: [480, 640, 960, 1080, 1600, 2400],
    imageSizes: [96, 160, 240, 320],
  },
};
export default nextConfig;
