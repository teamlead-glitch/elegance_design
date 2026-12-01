'use client';
import Link from 'next/link';
import Icon, { WhatsAppIcon } from '@/components/Icon';
import { useStore } from '@/components/store';
import { SHOP } from '@/lib/data';

const DEMO = {
  ref: 'EF-10234',
  date: '25 Nov 2026',
  lines: [
    { name: 'Kashmiri Chilli Powder 200g', sku: 'CP-0142', qty: 20, free: 4 },
    { name: 'Lime Squash 750ml', sku: 'SQ-0044', qty: 8, free: 0 },
    { name: 'Mixed Fruit Jam 500g', sku: 'FJ-0207', qty: 12, free: 0 },
  ],
};

const STATUSES = [['New', 'Today'], ['Processing', 'We prepare boxes'], ['Dispatched', 'On its way'], ['Delivered', 'Email at each step']];

export default function OrderPlaced() {
  const { lastOrder, notify } = useStore();
  const order = lastOrder || DEMO;

  const share = () => {
    const text = ['Elegance Foods · Order ' + order.ref, 'Shop: ' + SHOP.name + ' · ' + order.date, ...order.lines.map((l) => '• ' + l.name + ' – ' + l.qty + (l.free ? ' (+' + l.free + ' free)' : '')), 'Status: New'].join('\n');
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
  };
  const copy = () => { navigator.clipboard && navigator.clipboard.writeText(order.ref); notify('Order reference copied'); };

  return (
    <section className="section section-muted">
      <div className="container" style={{ maxWidth: 'calc(680px + 2 * var(--gutter))' }}>
        <div className="card card-padded anim-rise" style={{ gap: 28, boxShadow: 'var(--shadow-sm)' }}>
          <div className="stack" style={{ alignItems: 'center', textAlign: 'center', gap: 12 }}>
            <span style={{ width: 64, height: 64, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--success-50)', color: 'var(--success-600)' }}><Icon name="check" size={32} strokeWidth={2.5} /></span>
            <h1 className="text-h2" style={{ margin: 0, fontWeight: 600 }}>Order placed</h1>
            <p className="text-muted" style={{ margin: 0 }}>Thank you, {SHOP.name}. A confirmation has been sent to {SHOP.email}.</p>
            <div className="row" style={{ gap: 8 }}>
              <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.02em', border: '1px solid var(--color-border-control)', borderRadius: 999, padding: '8px 18px' }}>{order.ref}</span>
              <button type="button" className="icon-btn icon-btn-tint" aria-label="Copy order reference" onClick={copy}><Icon name="copy" size={16} /></button>
            </div>
          </div>

          <ol className="steps op-steps" style={{ listStyle: 'none', margin: 0, padding: 0, gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))' }}>
            {STATUSES.map(([s, d], i) => (
              <li key={s} className="stack" style={{ gap: 6 }}>
                <span className={'step-num' + (i === 0 ? ' done' : '')} style={i === 0 ? undefined : { color: 'var(--color-text-subtle)' }}>{i === 0 ? <Icon name="check" size={16} strokeWidth={2.5} /> : i + 1}</span>
                <strong className="text-sm">{s}</strong>
                <span className="text-caption">{d}</span>
              </li>
            ))}
          </ol>

          <div className="stack" style={{ gap: 0, borderTop: '1px solid var(--color-border)' }}>
            {order.lines.map((l) => (
              <div key={l.sku} className="row between" style={{ padding: '12px 0', borderBottom: '1px solid var(--color-border)' }}>
                <span className="text-muted">{l.name}</span>
                <span className="text-sm"><strong>{l.qty}</strong>{l.free > 0 && <span style={{ color: 'var(--primary-700)' }}> + {l.free} free</span>}</span>
              </div>
            ))}
          </div>

          <div className="op-actions">
            <button type="button" className="op-btn op-wa" onClick={share}>
              <WhatsAppIcon size={20} /> Share receipt on WhatsApp
            </button>
            <div className="op-nav">
              <Link href="/" className="op-btn op-home"><Icon name="arrow-left" size={18} /> Back to Home</Link>
              <Link href="/products/" className="op-btn op-shop">Continue Shopping <Icon name="arrow-right" size={18} /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
