// Sub-folder the static export is served from (e.g. "/design"), or "" at the domain root.
// Set NEXT_PUBLIC_BASE_PATH in .env.production. next/link, next/image and router.push add it
// automatically; use asset() for raw paths such as <img src> or metadata icons.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p) => BASE_PATH + p;
