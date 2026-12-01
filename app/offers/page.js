'use client';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import BottomSheet from '@/components/BottomSheet';
import Icon from '@/components/Icon';
import { Breadcrumbs } from '@/components/ui';
import { FilterGroup, toggleIn } from '@/components/Filters';
import { BRANDS, CATEGORIES, PRODUCTS } from '@/lib/data';

const SORTS = [['name', 'Name A–Z'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['new', 'Newest first']];
const BY = { name: (a, b) => a.name.localeCompare(b.name), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, new: (a, b) => Number(b.isNew) - Number(a.isNew) };

export default function OffersPage() {
  const [cats, setCats] = useState([]);
  const [brands, setBrands] = useState([]);
  const [sheet, setSheet] = useState(false);
  const [sort, setSort] = useState('name');
  const all = PRODUCTS.filter((p) => p.offer);
  const list = useMemo(() => all.filter((p) => (!cats.length || cats.includes(p.category)) && (!brands.length || brands.includes(p.brand))).sort(BY[sort]), [cats, brands, sort]);
  const clear = () => { setCats([]); setBrands([]); };
  const chips = [
    ...cats.map((c) => ({ label: CATEGORIES.find((x) => x.slug === c).name, clear: () => setCats(toggleIn(cats, c)) })),
    ...brands.map((b) => ({ label: BRANDS.find((x) => x.slug === b).name, clear: () => setBrands(toggleIn(brands, b)) })),
  ];
  const catOptions = CATEGORIES.map((c) => ({ value: c.slug, label: c.name, count: all.filter((p) => p.category === c.slug).length }));
  const brandGroup = <FilterGroup title="Brand" selected={brands} onToggle={(v) => setBrands(toggleIn(brands, v))} options={BRANDS.map((b) => ({ value: b.slug, label: b.name, count: all.filter((p) => p.brand === b.slug).length }))} />;

  return (
    <>
      <section className="home-hero hero hero-photo hero-brand-photo shop-hero">
        <Image src="/images/banners/hero-jams.webp" alt="" fill priority sizes="100vw" className="hero-media" />
        <div className="container stack shop-hero-inner">
          <Breadcrumbs inverse items={[{ label: 'Home', href: '/' }, { label: 'Offers' }]} />
          <span className="badge shop-hero-badge"><Icon name="offer" size={14} /> Buy X get Y free</span>
          <h1 className="text-display shop-hero-title">Buy more, get boxes free.</h1>
          <p className="text-lead lead shop-hero-lead">Each product has its own offer. Free boxes are added to your basket automatically.</p>
        </div>
      </section>
      <section className="section-sm shop-section">
        <div className="container sidebar-layout">
          <aside className="card card-outline shop-aside" style={{ padding: '4px 20px 12px' }} aria-label="Filters">
            {brandGroup}
            <FilterGroup title="Category" selected={cats} onToggle={(v) => setCats(toggleIn(cats, v))} options={catOptions} />
            <button type="button" className="btn btn-ghost btn-sm btn-block" onClick={clear}>Clear all filters</button>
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
                <span className="text-sm text-muted shop-count"><strong style={{ color: 'var(--color-text)' }}>{list.length}</strong> products on offer</span>
                <button type="button" className="shop-filter-btn" onClick={() => setSheet(true)}>
                  <Icon name="grid" size={16} /> Brand{brands.length > 0 && <span className="shop-filter-count">{brands.length}</span>}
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
                  <button type="button" className="shop-clear" onClick={clear}>Clear</button>
                </div>
              )}
            </div>
            {list.length ? (
              <div className="product-grid">
                {list.map((p) => <ProductCard key={p.sku} product={p} />)}
              </div>
            ) : (
              <div className="empty-block">
                <span className="empty-block-icon"><Icon name="offer" size={28} /></span>
                <h2 className="text-h4" style={{ margin: 0 }}>No offers in this selection</h2>
                <p className="text-muted" style={{ margin: 0 }}>Try another category or brand.</p>
                <button type="button" className="btn btn-primary" onClick={clear}>Show all offers</button>
              </div>
            )}
          </div>
        </div>
      </section>
      <BottomSheet
        open={sheet}
        onClose={() => setSheet(false)}
        title="Filter by brand"
        footer={<><button type="button" className="btn btn-outline" onClick={() => setBrands([])}>Clear</button><button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => setSheet(false)}>Show {list.length} products</button></>}
      >
        {brandGroup}
      </BottomSheet>
    </>
  );
}
