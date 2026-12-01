'use client';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import Icon from '@/components/Icon';
import ProductCard from '@/components/ProductCard';
import BottomSheet from '@/components/BottomSheet';
import { Breadcrumbs } from '@/components/ui';
import { FilterGroup, toggleIn } from '@/components/Filters';
import { BRANDS, CATEGORIES, PRODUCTS, TAGS, brandOf } from '@/lib/data';

const SORTS = [['name', 'Name A–Z'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['new', 'Newest first']];

export default function ProductsPage() {
  const [q, setQ] = useState('');
  const [tag, setTag] = useState('All');
  const [cats, setCats] = useState([]);
  const [brands, setBrands] = useState([]);
  const [sort, setSort] = useState('name');
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get('q')) setQ(sp.get('q'));
    if (sp.get('category')) setCats([sp.get('category')]);
    if (sp.get('brand')) setBrands([sp.get('brand')]);
    if (TAGS.includes(sp.get('tag'))) setTag(sp.get('tag'));
    // header search sheet → "See all results" while this page is already open
    const onSearch = (e) => { setQ(e.detail || ''); setTag('All'); setCats([]); setBrands([]); };
    // header search sheet → brand picked while this page is already open
    const onBrand = (e) => { setQ(''); setTag('All'); setCats([]); setBrands(e.detail ? [e.detail] : []); };
    window.addEventListener('ef:search', onSearch);
    window.addEventListener('ef:brand', onBrand);
    return () => { window.removeEventListener('ef:search', onSearch); window.removeEventListener('ef:brand', onBrand); };
  }, []);

  const matches = (p, o = {}) => {
    const s = q.trim().toLowerCase();
    const c = o.cats ?? cats;
    return (!s || (p.name + ' ' + brandOf(p).name + ' ' + p.tags.join(' ')).toLowerCase().includes(s)) &&
      (tag === 'All' || p.tags.includes(tag)) &&
      (!c.length || c.includes(p.category)) &&
      (!brands.length || brands.includes(p.brand));
  };

  const list = useMemo(() => {
    const by = { name: (a, b) => a.name.localeCompare(b.name), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, new: (a, b) => Number(b.isNew) - Number(a.isNew) };
    return PRODUCTS.filter((p) => matches(p)).sort(by[sort]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, tag, cats, brands, sort]);

  const title = cats.length === 1 ? CATEGORIES.find((c) => c.slug === cats[0]).name : brands.length === 1 ? BRANDS.find((b) => b.slug === brands[0]).name : 'All products';
  const chips = [
    ...cats.map((c) => ({ label: CATEGORIES.find((x) => x.slug === c).name, clear: () => setCats(toggleIn(cats, c)) })),
    ...brands.map((b) => ({ label: BRANDS.find((x) => x.slug === b).name, clear: () => setBrands(toggleIn(brands, b)) })),
  ];
  const filterCount = brands.length + cats.length;
  const clearAll = () => { setCats([]); setBrands([]); setTag('All'); setQ(''); };
  const clearFilters = () => { setCats([]); setBrands([]); };

  const filters = (
    <>
      <FilterGroup title="Brand" selected={brands} onToggle={(v) => setBrands(toggleIn(brands, v))} options={BRANDS.map((b) => ({ value: b.slug, label: b.name, count: PRODUCTS.filter((p) => p.brand === b.slug).length }))} />
      <FilterGroup title="Category" selected={cats} onToggle={(v) => setCats(toggleIn(cats, v))} options={CATEGORIES.map((c) => ({ value: c.slug, label: c.name, count: PRODUCTS.filter((p) => p.category === c.slug).length }))} />
    </>
  );

  return (
    <>
      <section className="home-hero hero hero-photo hero-brand-photo shop-hero">
        <Image src="/images/banners/hero-jams.webp" alt="" fill priority sizes="100vw" className="hero-media" />
        <div className="container stack shop-hero-inner">
          <Breadcrumbs inverse items={[{ label: 'Home', href: '/' }, { label: 'Products', href: cats.length || brands.length ? '/products/' : undefined }, ...(title !== 'All products' ? [{ label: title }] : [])]} />
          <span className="badge shop-hero-badge"><Icon name="store" size={14} /> Wholesale catalogue</span>
          <h1 className="text-display shop-hero-title">{title}</h1>
          <p className="text-lead lead shop-hero-lead">Curry powders, squashes and fruit jams from {BRANDS.length} brands — everything to stock your shop shelves.</p>
          <div className="search-field shop-search">
            <Icon name="search" />
            <input type="search" enterKeyHint="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by product name or keyword" aria-label="Search products" />
            {q && <button type="button" className="icon-btn icon-btn-sm" aria-label="Clear search" onClick={() => setQ('')}><Icon name="x" size={16} /></button>}
          </div>
          <div className="tabs tabs-pill tabs-inverse" role="tablist" aria-label="Product tags">
            {['All', ...TAGS].map((t) => (
              <button key={t} type="button" role="tab" className="tab" aria-selected={tag === t} onClick={() => setTag(t)}>{t}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm shop-section">
        <div className="container sidebar-layout">
          <aside className="card card-outline shop-aside" style={{ padding: '4px 20px 12px' }} aria-label="Filters">
            {filters}
            <button type="button" className="btn btn-ghost btn-sm btn-block" onClick={clearAll}>Clear all filters</button>
          </aside>

          <div className="stack" style={{ gap: 16, minWidth: 0 }}>
            <div className="shop-toolbar">
              <div className="shop-cats" role="group" aria-label="Categories">
                <button type="button" className="chip" aria-pressed={!cats.length} onClick={() => setCats([])}>All</button>
                {CATEGORIES.map((c) => (
                  <button key={c.slug} type="button" className="chip" aria-pressed={cats.length === 1 && cats[0] === c.slug} onClick={() => setCats(cats.length === 1 && cats[0] === c.slug ? [] : [c.slug])}>
                    <Icon name={c.icon} size={15} /> {c.name}
                  </button>
                ))}
              </div>
              <div className="shop-bar">
                <span className="text-sm text-muted shop-count"><strong style={{ color: 'var(--color-text)' }}>{list.length}</strong> products</span>
                <button type="button" className="shop-filter-btn" onClick={() => setSheet(true)}>
                  <Icon name="grid" size={16} /> Filters{filterCount > 0 && <span className="shop-filter-count">{filterCount}</span>}
                </button>
                <label className="select shop-sort">
                  <span className="sr-only">Sort</span>
                  <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    {SORTS.map(([v, l]) => <option key={v} value={v}>{(v === 'name' ? 'Sort: ' : '') + l}</option>)}
                  </select>
                </label>
              </div>
              {chips.length > 0 && (
                <div className="cluster shop-chips">
                  {chips.map((c) => (
                    <button key={c.label} type="button" className="chip is-selected" onClick={c.clear} aria-label={'Remove filter ' + c.label}>{c.label} <Icon name="x" size={14} /></button>
                  ))}
                  <button type="button" className="shop-clear" onClick={clearFilters}>Clear</button>
                </div>
              )}
            </div>

            {list.length ? (
              <div className="product-grid">
                {list.map((p) => <ProductCard key={p.sku} product={p} />)}
              </div>
            ) : (
              <div className="empty-block">
                <span className="empty-block-icon"><Icon name="search" size={28} /></span>
                <h2 className="text-h4" style={{ margin: 0 }}>No products match</h2>
                <p className="text-muted" style={{ margin: 0 }}>Try a different keyword or clear the filters.</p>
                <button type="button" className="btn btn-primary" onClick={clearAll}>Clear search &amp; filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <BottomSheet
        open={sheet}
        onClose={() => setSheet(false)}
        title="Filters"
        footer={
          <>
            <button type="button" className="btn btn-outline" onClick={clearFilters}>Clear</button>
            <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => setSheet(false)}>Show {list.length} products</button>
          </>
        }
      >
        {filters}
      </BottomSheet>
    </>
  );
}
