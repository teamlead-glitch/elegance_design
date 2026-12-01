'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import { Check, PageIntro } from '@/components/ui';
import { useStore } from '@/components/store';
import { SHOP } from '@/lib/data';

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, totals, clear, setLastOrder, ready, isApproved } = useStore();
  // Cart & checkout are for logged-in shops only
  useEffect(() => { if (ready && !isApproved) router.replace('/login/?next=checkout'); }, [ready, isApproved, router]);
  const [confirm, setConfirm] = useState(false);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  if (!ready || !isApproved) return <section className="section"><div className="container" style={{ minHeight: '40vh' }} /></section>;

  const submit = () => {
    setBusy(true);
    setTimeout(() => {
      setLastOrder({
        ref: 'EF-' + (10234 + Math.floor(Math.random() * 900)),
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        note,
        lines: lines.map((l) => ({ name: l.product.name, sku: l.product.sku, qty: l.qty, free: l.free })),
      });
      clear();
      router.push('/order/thank-you/');
    }, 700);
  };

  return (
    <>
      <PageIntro crumbs={[{ label: 'Cart', href: '/cart/' }, { label: 'Checkout' }]} title="Review & submit" />
      <section className="section-sm">
        <div className="container" style={{ maxWidth: 'calc(820px + 2 * var(--gutter))' }}>
          {lines.length === 0 ? (
            <div className="empty-block">
              <span className="empty-block-icon"><Icon name="bag" size={28} /></span>
              <h2 className="text-h3" style={{ margin: 0 }}>Nothing to check out</h2>
              <p className="text-muted" style={{ margin: 0 }}>Your basket is empty. Add products to place an order.</p>
              <Link href="/products/" className="btn btn-primary">Browse Products</Link>
            </div>
          ) : (
            <div className="stack" style={{ gap: 18 }}>
              <div className="card card-outline card-padded" style={{ gap: 12 }}>
                <div className="row between wrap">
                  <span className="eyebrow">Step 1 · Deliver to</span>
                  <span className="text-caption">From your shop profile</span>
                </div>
                <strong style={{ fontSize: 17 }}>{SHOP.name}</strong>
                <span className="text-muted text-sm">{SHOP.contact} · {SHOP.mobile} · {SHOP.email}</span>
                <span className="text-muted text-sm">{SHOP.address}, {SHOP.town} – {SHOP.pin}</span>
              </div>

              <div className="card card-outline card-padded" style={{ gap: 4 }}>
                <div className="row between" style={{ marginBottom: 8 }}>
                  <span className="eyebrow">Step 2 · Items</span>
                  <Link href="/cart/" className="text-sm">Edit basket</Link>
                </div>
                {lines.map((l) => (
                  <div key={l.product.sku} className="row between" style={{ padding: '12px 0', borderBottom: '1px solid var(--color-border)' }}>
                    <span className="stack" style={{ gap: 0 }}>
                      <span style={{ fontWeight: 500 }}>{l.product.name}</span>
                    </span>
                    <span className="text-sm" style={{ textAlign: 'right' }}>
                      <strong>{l.qty} boxes</strong>
                      {l.free > 0 && <span style={{ color: 'var(--primary-700)' }}> + {l.free} free</span>}
                    </span>
                  </div>
                ))}
              </div>

              <div className="card card-outline card-padded" style={{ gap: 12 }}>
                <span className="eyebrow">Step 3 · Note</span>
                <label className="field-label">
                  <span className="label-text">Note for Elegance Foods <span className="label-optional">(optional)</span></span>
                  <textarea className="input" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="E.g. preferred delivery day" />
                </label>
              </div>

              <div className="card card-outline card-padded row between wrap" style={{ flexDirection: 'row', gap: 16 }}>
                <div style={{ flex: '1 1 300px' }}>
                  <Check checked={confirm} onChange={() => setConfirm(!confirm)}>I confirm this order. Payment is handled offline with Elegance Foods.</Check>
                </div>
                <div className="stack checkout-cta" style={{ gap: 8, alignItems: 'flex-end' }}>
                  <button type="button" className="btn btn-primary btn-lg" disabled={!confirm} aria-busy={busy} onClick={submit}>
                    Submit Order <Icon name="arrow-right" size={16} className="btn-icon btn-icon-end" />
                    {busy && <span className="spinner" style={{ position: 'absolute' }} />}
                  </button>
                  <span className="text-caption">If stock changed, you’ll see updated quantities before placing.</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {lines.length > 0 && (
        <>
          <div className="sticky-spacer" aria-hidden="true" />
          <div className="sticky-bar">
            <div className="stack" style={{ gap: 0, minWidth: 0 }}>
              <strong style={{ fontSize: 15 }}>{totals.boxes} boxes</strong>
              <span className="pd-bar-note">{confirm ? 'Ready to submit' : 'Tick “I confirm” above'}</span>
            </div>
            <button type="button" className="btn btn-primary" style={{ flex: 1 }} disabled={!confirm || busy} aria-busy={busy} onClick={submit}>
              {busy ? 'Submitting…' : 'Submit Order'} {!busy && <Icon name="arrow-right" size={16} />}
            </button>
          </div>
        </>
      )}
    </>
  );
}
