'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import Icon from '@/components/Icon';
import ProductCard from '@/components/ProductCard';
import { Breadcrumbs, ProductImage, Qty } from '@/components/ui';
import { useStore } from '@/components/store';
import { PRODUCTS, brandOf, categoryOf, formatINR, freeBoxes, getProduct, productGallery, stockState } from '@/lib/data';

export default function ProductDetail({ slug }) {
  const p = getProduct(slug);
  const cat = categoryOf(p);
  const brand = brandOf(p);
  const { isApproved, add, notify } = useStore();
  const [qty, setQty] = useState(p.offer ? p.offer.buy : 1);
  const [view, setView] = useState(0);
  const track = useRef(null);
  const goTo = (i) => { const el = track.current; if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' }); setView(i); };
  const onSwipe = () => { const el = track.current; if (el) setView(Math.round(el.scrollLeft / el.clientWidth)); };
  const gallery = productGallery(p);
  const free = freeBoxes(p, qty);
  const total = qty + free;
  const s = stockState(p);
  const over = total > p.stock;
  const related = PRODUCTS.filter((x) => x.category === p.category && x.sku !== p.sku).slice(0, 4);
  const fromBrand = PRODUCTS.filter((x) => x.brand === p.brand && x.sku !== p.sku).slice(0, 4);

  const addToCart = () => {
    add(p.sku, qty);
    notify(qty + (qty === 1 ? ' box of ' : ' boxes of ') + p.name + ' added to your basket');
  };

  return (
    <>
      <section className="section-sm">
        <div className="container stack" style={{ gap: 28 }}>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products/' }, { label: cat.name, href: '/products/?category=' + cat.slug }, { label: p.name }]} />
          <div className="grid-2 pd-layout" style={{ alignItems: 'start' }}>
            <div className="stack pd-media" style={{ gap: 12 }}>
              <div className="pd-gallery">
                <div className="pd-track" ref={track} onScroll={onSwipe} aria-label="Product images">
                  {gallery.map((g, i) => (
                    <ProductImage key={g.src} product={p} src={g.src} alt={g.alt} ratio="1 / 1" sizes="(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw" priority={i === 0} />
                  ))}
                </div>
                <span className="pd-sample">Sample image</span>
                <span className="pd-count">{view + 1} / {gallery.length}</span>
              </div>
              <div className="thumbs">
                {gallery.map((g, i) => (
                  <button key={g.src} type="button" aria-pressed={view === i} aria-label={'Image ' + (i + 1) + ': ' + g.alt} onClick={() => goTo(i)}>
                    <ProductImage product={p} src={g.src} alt="" ratio="1 / 1" sizes="(min-width: 1024px) 140px, 25vw" />
                  </button>
                ))}
              </div>
            </div>

            <div className="stack pd-main" style={{ gap: 20 }}>
              <div className="pd-kicker">
                {p.offer && <span className="pd-offer-badge">On offer</span>}
                <span className="eyebrow">{brand.name}</span>
              </div>
              <h1 className="pd-title">{p.name}</h1>
              {(p.isNew || p.tags.length > 0) && (
                <ul className="pd-tags" aria-label="Tags">
                  {p.isNew && <li><span className="pd-tag pd-tag-new">New</span></li>}
                  {p.tags.map((t) => (
                    <li key={t}><Link href={'/products/?tag=' + encodeURIComponent(t)} className="pd-tag">{t}</Link></li>
                  ))}
                </ul>
              )}
              <div className="row wrap" style={{ gap: 14 }}>
                <span className="price-lg">₹{formatINR(p.price)}<span className="text-sm text-muted" style={{ fontWeight: 400 }}> / box</span></span>
                {s === 'in' && <span className="badge badge-success badge-dot">In stock · {p.stock} boxes</span>}
                {s === 'low' && <span className="badge badge-warning badge-dot">Only {p.stock} boxes left</span>}
                {s === 'out' && <span className="badge badge-danger badge-dot">Out of stock</span>}
              </div>
              {p.offer && (
                <div className="offer-box">
                  <span style={{ display: 'grid', placeItems: 'center', width: 40, height: 40, borderRadius: 10, background: 'var(--color-primary)', color: '#fff', flexShrink: 0 }}><Icon name="offer" size={20} /></span>
                  <div className="stack" style={{ gap: 2 }}>
                    <strong style={{ fontSize: 16 }}>Buy {p.offer.buy} boxes, get {p.offer.get} free</strong>
                    <span className="text-sm">Applies for every {p.offer.buy} boxes — added automatically.</span>
                  </div>
                </div>
              )}

              {s !== 'out' && (
                <div className="stack" style={{ gap: 10 }}>
                  <span className="text-sm" style={{ fontWeight: 500 }}>Quantity (boxes)</span>
                  <div className="row wrap" style={{ gap: 16 }}>
                    <Qty value={qty} onChange={setQty} />
                    <span className="text-sm">
                      {qty} {qty === 1 ? 'box' : 'boxes'}{free > 0 && <> + <strong style={{ color: 'var(--primary-700)' }}>{free} free</strong></>} → <strong>{total} {total === 1 ? 'box' : 'boxes'} total</strong>
                    </span>
                  </div>
                  {over && <span className="field-error" role="alert"><Icon name="alert" size={14} /> Only {p.stock} boxes available, including free boxes.</span>}
                </div>
              )}

              <div className="pd-cta">
              {s === 'out' ? (
                <button type="button" className="btn btn-outline btn-lg btn-block" disabled>Out of stock</button>
              ) : isApproved ? (
                <button type="button" className="btn btn-primary btn-lg btn-block" onClick={addToCart} disabled={over}>
                  <Icon name="bag" size={18} /> Add to Cart
                </button>
              ) : (
                <div className="stack" style={{ gap: 10 }}>
                  <Link href="/login/" className="btn btn-primary btn-lg btn-block">Login to Order</Link>
                  <div className="alert alert-info">
                    <span className="alert-icon"><Icon name="info" size={18} /></span>
                    <span>Ordering is available to approved shops. <Link href="/register/">Register your shop</Link></span>
                  </div>
                </div>
              )}
              </div>
            </div>

            <section className="pd-info" aria-labelledby="pd-desc">
                <h2 id="pd-desc" className="pd-info-title">Description</h2>
                {/* Rich text from the admin editor (sanitized server-side) */}
                {p.description
                  ? <div className="pd-rte" dangerouslySetInnerHTML={{ __html: p.description }} />
                  : <p className="pd-info-text">{p.name} from {brand.name}. Packed for retail shelves.</p>}
              </section>
          </div>
        </div>
      </section>

      {fromBrand.length > 0 && (
        <section className="section section-muted">
          <div className="container">
            <div className="pd-more-head">
              <h2 className="text-h3">More from {brand.name}</h2>
              <Link href={'/products/?brand=' + brand.slug} className="pd-more-link">View all <Icon name="arrow-right" size={16} /></Link>
            </div>
            <div className="product-grid product-grid-4">
              {fromBrand.map((r) => <ProductCard key={r.sku} product={r} />)}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className={'section' + (fromBrand.length ? '' : ' section-muted')}>
          <div className="container">
            <div className="pd-more-head">
              <h2 className="text-h3">More from {cat.name}</h2>
              <Link href={'/products/?category=' + cat.slug} className="pd-more-link">View all <Icon name="arrow-right" size={16} /></Link>
            </div>
            <div className="product-grid product-grid-4">
              {related.map((r) => <ProductCard key={r.sku} product={r} />)}
            </div>
          </div>
        </section>
      )}

      {/* Sticky action bar — phones & tablets */}
      <div className="sticky-spacer" aria-hidden="true" />
      <div className="sticky-bar pd-bar">
        {s === 'out' ? (
          <button type="button" className="btn btn-outline btn-block" disabled>Out of stock</button>
        ) : isApproved ? (
          <div className="pd-bar-inner">
            {(free > 0 || over) && (
              <span className={'pd-bar-summary' + (over ? ' is-error' : '')} role={over ? 'alert' : undefined}>
                {over ? 'Only ' + p.stock + ' boxes available' : <>{qty} {qty === 1 ? 'box' : 'boxes'} + <strong>{free} free</strong> = {total} boxes</>}
              </span>
            )}
            <div className="pd-bar-row">
              <Qty value={qty} onChange={setQty} label="Quantity in boxes" />
              <button type="button" className="btn btn-primary pd-bar-add" onClick={addToCart} disabled={over}>
                <Icon name="bag" size={18} /> Add to Cart
              </button>
            </div>
          </div>
        ) : (
          <Link href="/login/" className="btn btn-primary btn-block">Login to Order</Link>
        )}
      </div>
    </>
  );
}
