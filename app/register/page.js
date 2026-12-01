'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Icon from '@/components/Icon';
import { Check, Field, PageIntro } from '@/components/ui';
import { COMPANY } from '@/lib/data';

export default function RegisterPage() {
  const router = useRouter();
  const [mobile, setMobile] = useState('');
  const [wa, setWa] = useState('');
  const [same, setSame] = useState(true);

  const submit = (e) => { e.preventDefault(); router.push('/register/thank-you/'); };

  return (
    <>
      <PageIntro crumbs={[{ label: 'Home', href: '/' }, { label: 'Register shop' }]} title="Register your shop" lead="Takes about 3 minutes. You can order once our team approves your shop." />
      <section className="section-sm">
        <div className="container sidebar-layout register-layout">
          <aside className="card card-padded" style={{ background: 'var(--color-surface-inverse)', color: '#fff', gap: 22 }}>
            <span className="eyebrow" style={{ color: 'rgb(255 255 255 / .6)' }}>Why register</span>
            {['Order the full range by the box', 'One common price for all shops', 'Free boxes on Buy X Get Y offers', 'Email updates on every order'].map((t) => (
              <span key={t} className="row" style={{ gap: 10, fontSize: 15 }}><Icon name="check" size={16} style={{ color: 'var(--accent-300)' }} /> {t}</span>
            ))}
            <span className="eyebrow" style={{ color: 'rgb(255 255 255 / .6)', marginTop: 6 }}>How approval works</span>
            {[['Submit this form', 'About 3 minutes'], ['We review your shop', 'Status: pending'], ['Approval email', 'Login and start ordering']].map(([t, d], i) => (
              <div key={t} className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
                <span className="step-num" style={{ borderColor: 'rgb(255 255 255 / .4)' }}>{i + 1}</span>
                <div className="stack" style={{ gap: 0 }}><strong>{t}</strong><span style={{ fontSize: 13, color: 'rgb(255 255 255 / .6)' }}>{d}</span></div>
              </div>
            ))}
            <div style={{ borderRadius: 12, background: 'rgb(255 255 255 / .06)', border: '1px solid rgb(255 255 255 / .1)', padding: 16 }}>
              <strong>Questions?</strong>
              <div style={{ fontSize: 14, color: 'rgb(255 255 255 / .7)' }}>Call {COMPANY.phone}</div>
            </div>
          </aside>

          <form className="stack" style={{ gap: 18 }} onSubmit={submit}>
            <div className="card card-outline card-padded" style={{ gap: 18 }}>
              <div className="stack" style={{ gap: 4 }}><span className="eyebrow">Section 1</span><h2 className="text-h4" style={{ margin: 0 }}>Shop details</h2></div>
              <div className="form-grid">
                <Field label="Shop name"><input className="input" required placeholder="E.g. Sri Lakshmi Stores" /></Field>
                <Field label="Contact person"><input className="input" required autoComplete="name" /></Field>
                <Field label="Mobile number"><input className="input" required type="tel" inputMode="tel" placeholder="+91 10-digit mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} /></Field>
                <div className="stack" style={{ gap: 6 }}>
                  <Field label="WhatsApp number">
                    <input className="input" required type="tel" inputMode="tel" placeholder="+91 WhatsApp number" value={same ? mobile : wa} onChange={(e) => setWa(e.target.value)} disabled={same} />
                  </Field>
                  <Check checked={same} onChange={() => setSame(!same)}>Same as mobile number</Check>
                </div>
                <Field label="Email" className="full" hint="Approval and order emails are sent here."><input className="input" required type="email" autoComplete="email" placeholder="you@example.com" /></Field>
              </div>
            </div>

            <div className="card card-outline card-padded" style={{ gap: 18 }}>
              <div className="stack" style={{ gap: 4 }}><span className="eyebrow">Section 2</span><h2 className="text-h4" style={{ margin: 0 }}>Shop address</h2></div>
              <div className="form-grid">
                <Field label="Address" className="full"><textarea className="input" required rows={2} placeholder="Building, street, landmark" /></Field>
                <Field label="Town / city"><input className="input" required /></Field>
                <Field label="PIN code"><input className="input" required inputMode="numeric" pattern="[0-9]{6}" placeholder="6-digit PIN" /></Field>
              </div>
            </div>

            <div className="card card-outline card-padded" style={{ gap: 18 }}>
              <div className="stack" style={{ gap: 4 }}><span className="eyebrow">Section 3</span><h2 className="text-h4" style={{ margin: 0 }}>Create your login</h2></div>
              <div className="form-grid">
                <Field label="Password" hint="At least 8 characters."><input className="input" required type="password" minLength={8} autoComplete="new-password" /></Field>
                <Field label="Confirm password"><input className="input" required type="password" minLength={8} autoComplete="new-password" /></Field>
              </div>
            </div>

            <Check required>I confirm these details are correct and agree to the <Link href="/terms/" target="_blank" rel="noopener noreferrer">terms<span className="sr-only"> (opens in a new tab)</span></Link>.</Check>
            <div className="row wrap between register-submit">
              <button type="submit" className="btn btn-primary btn-lg">Submit Registration <Icon name="arrow-right" size={16} className="btn-icon btn-icon-end" /></button>
              <span className="text-sm text-muted">Already registered? <Link href="/login/">Login</Link></span>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
