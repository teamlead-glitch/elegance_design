import Link from 'next/link';
import Icon from '@/components/Icon';
import { COMPANY } from '@/lib/data';

export const metadata = { title: 'Registration received' };

const STEPS = [
  ['Registration submitted', 'Today', true],
  ['Our team reviews your shop', 'We may call you on your mobile number', false],
  ['Approval email', 'Sent to your registered email', false],
  ['Login and place orders', 'Order boxes and get email updates', false],
];

export default function RegistrationReceived() {
  return (
    <section className="section section-muted">
      <div className="container" style={{ maxWidth: 'calc(620px + 2 * var(--gutter))' }}>
        <div className="card card-padded anim-rise" style={{ gap: 24, boxShadow: 'var(--shadow-sm)' }}>
          <span style={{ width: 56, height: 56, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--warning-50)', color: 'var(--warning-600)' }}><Icon name="clock" size={28} /></span>
          <div className="stack" style={{ gap: 8 }}>
            <h1 className="text-h2" style={{ margin: 0, fontWeight: 600 }}>Registration received</h1>
            <p className="text-muted" style={{ margin: 0 }}>Thank you. Your registration is <strong style={{ color: 'var(--color-text)' }}>pending approval</strong> — we’ll email you once it’s reviewed.</p>
          </div>
          <span className="badge badge-warning badge-dot" style={{ alignSelf: 'flex-start' }}>Pending approval</span>
          <ol className="stack" style={{ listStyle: 'none', margin: 0, padding: 0, gap: 18 }}>
            {STEPS.map(([t, d, done], i) => (
              <li key={t} className="row" style={{ alignItems: 'flex-start', gap: 14 }}>
                <span className={'step-num' + (done ? ' done' : '')} style={done ? undefined : { color: 'var(--color-text-subtle)' }}>{done ? <Icon name="check" size={16} strokeWidth={2.5} /> : i + 1}</span>
                <div className="stack" style={{ gap: 0 }}><strong>{t}</strong><span className="text-sm text-muted">{d}</span></div>
              </li>
            ))}
          </ol>
          <div className="alert">
            <span className="alert-icon"><Icon name="info" size={18} /></span>
            <span>If we can’t approve the registration, you’ll get an email asking you to call {COMPANY.phone}.</span>
          </div>
          <div className="row wrap">
            <Link href="/products/" className="btn btn-primary">Browse Products</Link>
            <Link href="/" className="btn btn-outline">Back to Home</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
