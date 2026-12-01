'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import { Photo, ProductImage } from './ui';
import { BRANDS, PRODUCTS, brandOf, categoryOf, formatINR } from '@/lib/data';

export const openSearch = () => window.dispatchEvent(new Event('ef:search-open'));

// Empty-state list: cap the brands so the panel keeps its size as more brands are added.
const MAX_BRANDS = 10;

// Full-screen on phones, floating panel on desktop. Live results as you type;
// "See all" opens the products page with the query.
export default function SearchSheet() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const input = useRef(null);
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener('ef:search-open', on);
    return () => window.removeEventListener('ef:search-open', on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => input.current?.focus(), 60);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; clearTimeout(t); window.removeEventListener('keydown', onKey); };
  }, [open]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return PRODUCTS.filter((p) => (p.name + ' ' + brandOf(p).name + ' ' + p.tags.join(' ')).toLowerCase().includes(s));
  }, [q]);

  const seeAll = (e) => {
    e?.preventDefault();
    const s = q.trim();
    setOpen(false);
    router.push('/products/' + (s ? '?q=' + encodeURIComponent(s) : ''));
    // products page may already be open: tell it about the new query
    setTimeout(() => window.dispatchEvent(new CustomEvent('ef:search', { detail: s })), 50);
  };

  const openBrand = (slug) => {
    setOpen(false);
    // products page may already be open (same path, no remount): tell it which brand to show
    setTimeout(() => window.dispatchEvent(new CustomEvent('ef:brand', { detail: slug })), 50);
  };

  if (!open) return null;
  return (
    <div className="ssheet-root" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="ssheet-backdrop" onClick={() => setOpen(false)} />
      <div className="ssheet">
        <form className="ssheet-bar" role="search" onSubmit={seeAll}>
          <button type="button" className="hdr-btn ssheet-back" aria-label="Close search" onClick={() => setOpen(false)}><Icon name="arrow-left" size={20} /></button>
          <label className="ssheet-field">
            <Icon name="search" size={20} />
            <input ref={input} type="search" enterKeyHint="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products or brands" aria-label="Search products" />
            {q && <button type="button" className="ssheet-clear" aria-label="Clear search" onClick={() => { setQ(''); input.current?.focus(); }}><Icon name="x" size={16} /></button>}
          </label>
        </form>

        <div className="ssheet-body">
          {!q.trim() ? (
            <>
              <span className="eyebrow">Browse brands</span>
              <ul className="ssheet-brands">
                {BRANDS.slice(0, MAX_BRANDS).map((b) => (
                  <li key={b.slug}>
                    <Link href={'/products/?brand=' + b.slug} className="ssheet-brand" onClick={() => openBrand(b.slug)}>
                      <Photo src={b.image} alt="" ratio="1 / 1" sizes="56px" className="ssheet-brand-img" />
                      <span className="ssheet-brand-name">{b.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : results.length ? (
            <>
              <span className="eyebrow">{results.length} {results.length === 1 ? 'product' : 'products'}</span>
              <ul className="ssheet-results">
                {results.slice(0, 8).map((p) => (
                  <li key={p.sku}>
                    <Link href={'/products/' + p.slug + '/'} className="ssheet-result" onClick={() => setOpen(false)}>
                      <ProductImage product={p} alt="" ratio="1 / 1" sizes="64px" style={{ width: 56, flexShrink: 0, borderRadius: 12 }} />
                      <span className="stack" style={{ gap: 2, minWidth: 0, flex: 1 }}>
                        <strong className="ssheet-result-name">{p.name}</strong>
                        <span className="text-xs text-muted">{brandOf(p).name} · {categoryOf(p).name}</span>
                      </span>
                      <span className="ssheet-result-price">₹{formatINR(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-primary btn-block" onClick={seeAll}>See all results <Icon name="arrow-right" size={16} /></button>
            </>
          ) : (
            <div className="ssheet-empty">
              <span className="ssheet-empty-icon"><Icon name="search" size={26} /></span>
              <strong>No products match “{q}”</strong>
              <span className="text-sm text-muted">Try a different product name or brand — or clear the search to browse brands.</span>
              <button type="button" className="btn btn-outline" onClick={() => setQ('')}>Clear search</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
