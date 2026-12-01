# Elegance Foods — B2B ordering (design review build)

Static Next.js (App Router, `output: 'export'`). Mock data only — no backend.

```bash
npm install
npm run build      # writes static site to ./out
npm run preview    # optional: serve ./out locally
```

Upload the contents of `out/` into the hosting folder (currently `/design/` on elegancefoods.phitanydev.in).

**Sub-folder:** the production build is served from `/design`, set in `.env.production` (`NEXT_PUBLIC_BASE_PATH=/design`). `npm run build` picks it up automatically; `npm run dev` still runs at `localhost:3000/`. To deploy at a domain root, set `NEXT_PUBLIC_BASE_PATH=` (empty) and rebuild. Use `asset()` from `lib/basePath.js` for raw `<img src>` paths.
Stop `npm run dev` before building — both use the `.next` folder.

- Mock data: `lib/data.js`
- Cart / login state (localStorage): `components/store.js`
- Design tokens + components: `styles/ds/*` (Phitany design system), brand theme in `app/globals.css`

## Images (sample photography)

All photos are **sample images for UI review** from [Unsplash](https://unsplash.com/license) (free for commercial use, no attribution required). Replace them with real pack shots before launch.

```
public/images/
  banners/            home-hero, offers-hero, offers-facet, contact-facet, kitchen, about-facet, about-story, auth-panel
                      → name-640|1080|1600|2400.webp
  brands/             <brand-slug>-480|960|1600.webp
  categories/         <category-slug>-480|960|1600.webp
  products/           <product-slug>-480|960|1600.webp
  products/gallery/   detail-page close-ups + carton shot (same widths)
```

- Paths are referenced **without** the width suffix (e.g. `/images/products/sambar-powder-500g.webp`); `lib/imageLoader.js` (custom `next/image` loader) picks the right variant for each `srcset` width.
- Image paths live in `lib/data.js` (`image`, `gallery` on products; `image` on brands/categories).
- To swap an image: export the new photo as WebP at each width above with the same file name.
- Reusable components: `Photo` and `ProductImage` in `components/ui.js`.

## Mobile-first layer

Phones (360–430px) are designed first; `styles/mobile.css` holds the mobile rules (loaded after `app/globals.css`).

- **Bottom tab bar** (`components/BottomNav.js`, below 1024px): Home · Products · Offers · Cart · Account (opens the side menu). Hidden on product detail and checkout, which have their own sticky action bar.
- **Search sheet** (`components/SearchSheet.js`): opened from the header search bar; live results as you type, category shortcuts, "See all results".
- **Bottom sheet** (`components/BottomSheet.js`): filters on Products / Offers below 1024px (desktop keeps the sidebar).
- **Sticky action bars**: product detail (quantity + Add to Cart), cart (boxes + Review Order), checkout (Submit Order).
- **Product grid**: 2 columns on phones, 3 on tablet/desktop (`.product-grid`); cards have an **Add to cart** button for approved shops (adds 1 box; quantity is changed on the cart page).
- Touch targets ≥ 44px, form text 16px (no iOS zoom), no horizontal overflow at 360px.
