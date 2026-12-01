'use client';
import Link from 'next/link';
import Icon from './Icon';
import { ProductImage } from './ui';
import { useStore } from './store';
import { brandOf, formatINR, offerLabel, stockState } from '@/lib/data';

export default function ProductCard({ product, sizes }) {
  const s = stockState(product);
  const { isApproved, add, notify } = useStore();
  const quickAdd = isApproved && s !== 'out';

  const onAdd = () => {
    add(product.sku, 1);
    notify(product.name + ' added to cart');
  };

  return (
    <article className="card card-outline card-interactive group pcard" style={{ height: '100%' }}>
      <div className="card-inset" style={{ position: 'relative' }}>
        <ProductImage product={product} className="card-media" ratio="1 / 1" sizes={sizes || '(min-width: 1280px) 300px, (min-width: 640px) 33vw, 50vw'} />
        <div className="pcard-badges">
          {product.offer && <span className="badge badge-solid badge-primary">{offerLabel(product)}</span>}
          {product.isNew && <span className="badge" style={{ background: 'var(--color-ink)', color: '#fff' }}>New</span>}
        </div>
      </div>
      <div className="card-body pcard-body">
        <span className="eyebrow">{brandOf(product).name}</span>
        <h3 className="pcard-title">
          <Link href={'/products/' + product.slug + '/'} className="card-link">{product.name}</Link>
        </h3>
        <div className="pcard-meta">
          <span className="pcard-price">
            ₹{formatINR(product.price)}<span className="text-caption" style={{ fontWeight: 400 }}> / box</span>
          </span>
          {s === 'in' && <span className="badge badge-success badge-dot">In stock</span>}
          {s === 'low' && <span className="badge badge-warning badge-dot">Low stock</span>}
          {s === 'out' && <span className="badge badge-danger badge-dot">Out of stock</span>}
        </div>
      </div>
      <div className="card-footer pcard-footer">
        {quickAdd ? (
          <button type="button" className="pcard-add" onClick={onAdd} aria-label={'Add ' + product.name + ' to cart'}>
            <Icon name="bag" size={17} /> <span>Add to cart</span>
          </button>
        ) : (
          <span className="btn-sweep pcard-view">
            <span className="pcard-view-label">{s === 'out' ? 'View Details' : 'View Product'}</span> <Icon name="arrow-right" size={16} className="btn-icon" />
          </span>
        )}
      </div>
    </article>
  );
}
