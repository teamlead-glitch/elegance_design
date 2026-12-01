'use client';
import Link from 'next/link';
import { useState } from 'react';
import AuthShell from '@/components/AuthShell';
import Icon from '@/components/Icon';
import { Field } from '@/components/ui';
import { useStore } from '@/components/store';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { notify } = useStore();

  return (
    <AuthShell quote="We’ll get you back to ordering in a minute.">
      <span style={{ width: 52, height: 52, borderRadius: 14, display: 'grid', placeItems: 'center', background: 'var(--primary-50)', color: 'var(--primary-700)' }}><Icon name="mail" size={24} /></span>
      <h1 className="text-h2" style={{ margin: 0, fontWeight: 600 }}>Forgot your password?</h1>
      {sent ? (
        <>
          <div className="alert alert-success" role="status">
            <span className="alert-icon"><Icon name="check" size={18} /></span>
            <div><div className="alert-title">Check your inbox</div>If {email} is registered, a reset link is on its way. It expires in 60 minutes.</div>
          </div>
          <button type="button" className="btn btn-outline btn-block" onClick={() => notify('Reset link sent again')}>Resend Link</button>
        </>
      ) : (
        <>
          <p className="text-muted" style={{ margin: 0 }}>Enter the email you registered with and we’ll send you a reset link.</p>
          <form className="stack" style={{ gap: 16 }} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <Field label="Email"><input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></Field>
            <button type="submit" className="btn btn-primary btn-lg btn-block">Send Reset Link</button>
          </form>
        </>
      )}
      <Link href="/login/" className="text-sm row" style={{ gap: 6, alignSelf: 'center' }}><Icon name="arrow-left" size={14} /> Back to login</Link>
    </AuthShell>
  );
}
