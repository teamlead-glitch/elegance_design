'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/Icon';
import { PageIntro, ProductImage, Qty } from '@/components/ui';
import { useStore } from '@/components/store';
import { brandOf } from '@/lib/data';

function offerHint(l) {
  const o = l.product.offer;
  if (!o) return null;
  if (l.free > 0) return 'Buy ' + o.buy + ' get ' + o.get + ' · ' + l.free + ' free boxes added';
  return 'Add ' + (o.buy - (l.qty % o.buy)) + ' more for ' + o.get + ' free';
}

export default function CartPage() {
  const { lines, totals, setQty, isApproved, notify, ready } = useStore();
  const router = useRouter();
  // Cart & checkout are for logged-in shops only
  useEffect(() => { if (ready && !isApproved) router.replace('/login/?next=cart'); }, [ready, isApproved, router]);
  if (!ready || !isApproved) return <section className="section"><div className="container" style={{ minHeight: '40vh' }} /></section>;

  return (
    <>
      <PageIntro crumbs={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} title="Your basket" lead={lines.length ? lines.length + ' products · ' + totals.boxes + ' boxes' : undefined} />
      <section className="section-sm">
        <div className="container-content" style={{ marginInline: 'auto' }}>
          {!isApproved && (
            <div className="alert alert-warning" style={{ marginBottom: 20 }}>
              <span className="alert-icon"><Icon name="info" size={18} /></span>
              <span>Login with an approved shop account to place orders. <Link href="/login/">Login</Link></span>
            </div>
          )}
          {lines.length === 0 ? (
            <div className="empty-block">
              <span className="empty-block-icon"><Icon name="bag" size={28} /></span>
              <h2 className="text-h3" style={{ margin: 0 }}>Your basket is empty</h2>
              <p className="text-muted" style={{ margin: 0 }}>Browse the range and add boxes to get started.</p>
              <Link href="/products/" className="btn btn-primary">Browse Products <Icon name="arrow-right" size={16} /></Link>
            </div>
          ) : (
            <div className="stack" style={{ gap: 14 }}>
              {lines.map((l) => {
                const hint = offerHint(l);
                return (
                  <article key={l.product.sku} className="card card-outline" style={{ padding: 16 }}>
                    <div className="cart-row">
                      <ProductImage product={l.product} alt="" ratio="1 / 1" sizes="96px" />
                      <div className="stack" style={{ gap: 4, minWidth: 0 }}>
                        <Link href={'/products/' + l.product.slug + '/'} style={{ color: 'var(--color-text)', fontWeight: 600, textDecoration: 'none' }}>{l.product.name}</Link>
                        <span className="text-caption">{brandOf(l.product).name}</span>
                        {hint && <span className="text-xs" style={{ color: 'var(--primary-700)', fontWeight: 600 }}><Icon name="offer" size={13} style={{ verticalAlign: '-2px' }} /> {hint}</span>}
                      </div>
                      <div className="cart-controls">
                        <Qty value={l.qty} onChange={(v) => setQty(l.product.sku, v)} label={'Quantity for ' + l.product.name} />
                        <div className="cart-total">
                          <strong>{l.total} {l.total === 1 ? 'box' : 'boxes'}</strong>
                          <span>{l.qty} paid{l.free > 0 && <> + <em>{l.free} free</em></>}</span>
                        </div>
                        <button type="button" className="icon-btn icon-btn-tint" aria-label={'Remove ' + l.product.name} onClick={() => { setQty(l.product.sku, 0); notify(l.product.name + ' removed'); }}><Icon name="trash" size={18} /></button>
                      </div>
                    </div>
                  </article>
                );
              })}
              <div className="row between wrap" style={{ marginTop: 12, gap: 16 }}>
                <Link href="/products/" className="btn btn-ghost"><Icon name="arrow-left" size={16} /> Continue Shopping</Link>
                <div className="stack cart-cta" style={{ gap: 8, alignItems: 'flex-end' }}>
                  {isApproved ? (
                    <Link href="/checkout/" className="btn btn-primary btn-lg">Review Order <Icon name="arrow-right" size={16} className="btn-icon btn-icon-end" /></Link>
                  ) : (
                    <Link href="/login/" className="btn btn-primary btn-lg">Login to Order</Link>
                  )}
                  <span className="text-caption">Prices aren’t shown at cart. Payment is handled offline.</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {lines.length > 0 && (
        <>
          <div className="sticky-spacer" aria-hidden="true" />
          <div className="sticky-bar cart-bar">
            <div className="stack" style={{ gap: 0, minWidth: 0 }}>
              <strong style={{ fontSize: 15 }}>{totals.boxes} boxes</strong>
              <span className="pd-bar-note">{lines.length} {lines.length === 1 ? 'product' : 'products'} · payment offline</span>
            </div>
            {isApproved ? (
              <Link href="/checkout/" className="btn btn-primary" style={{ flex: 1 }}>Review Order <Icon name="arrow-right" size={16} /></Link>
            ) : (
              <Link href="/login/" className="btn btn-primary" style={{ flex: 1 }}>Login to Order</Link>
            )}
          </div>
        </>
      )}
    </>
  );
}
