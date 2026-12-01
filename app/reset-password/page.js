'use client';
import Link from 'next/link';
import { useState } from 'react';
import AuthShell from '@/components/AuthShell';
import Icon from '@/components/Icon';
import { Field } from '@/components/ui';
import { SHOP } from '@/lib/data';

function Rule({ ok, children }) {
  return (
    <span className="row text-sm" style={{ gap: 8, color: ok ? 'var(--success-700)' : 'var(--color-text-subtle)' }}>
      <span style={{ width: 18, height: 18, borderRadius: '50%', display: 'grid', placeItems: 'center', background: ok ? 'var(--success-600)' : 'var(--neutral-200)', color: '#fff' }}><Icon name="check" size={11} strokeWidth={3} /></span>
      {children}
    </span>
  );
}

export default function ResetPassword() {
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [state, setState] = useState('form');
  const rules = [pw.length >= 8, /\d/.test(pw), pw.length > 0 && pw === pw2];
  const valid = rules.every(Boolean);

  return (
    <AuthShell>
      <span style={{ width: 52, height: 52, borderRadius: 14, display: 'grid', placeItems: 'center', background: 'var(--primary-50)', color: 'var(--primary-700)' }}><Icon name="key" size={24} /></span>
      {state === 'done' && (
        <>
          <h1 className="text-h2" style={{ margin: 0, fontWeight: 600 }}>Password updated</h1>
          <div className="alert alert-success"><span className="alert-icon"><Icon name="check" size={18} /></span><span>You can now log in with your new password.</span></div>
          <Link href="/login/" className="btn btn-primary btn-lg btn-block">Go to Login</Link>
        </>
      )}
      {state === 'expired' && (
        <>
          <h1 className="text-h2" style={{ margin: 0, fontWeight: 600 }}>This link has expired</h1>
          <div className="alert alert-danger"><span className="alert-icon"><Icon name="alert" size={18} /></span><span>Reset links are valid for 60 minutes. Request a new one to continue.</span></div>
          <Link href="/forgot-password/" className="btn btn-primary btn-lg btn-block">Request a New Link</Link>
        </>
      )}
      {state === 'form' && (
        <>
          <h1 className="text-h2" style={{ margin: 0, fontWeight: 600 }}>Set a new password</h1>
          <p className="text-muted" style={{ margin: 0 }}>For {SHOP.email}</p>
          <form className="stack" style={{ gap: 16 }} onSubmit={(e) => { e.preventDefault(); if (valid) setState('done'); }}>
            <Field label="New password"><input className="input" type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /></Field>
            <div className="stack" style={{ gap: 6 }}>
              <Rule ok={rules[0]}>At least 8 characters</Rule>
              <Rule ok={rules[1]}>One number</Rule>
              <Rule ok={rules[2]}>Passwords match</Rule>
            </div>
            <Field label="Confirm new password"><input className="input" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} /></Field>
            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={!valid}>Save New Password</button>
          </form>
          <button type="button" className="btn btn-ghost btn-sm" style={{ alignSelf: 'center' }} onClick={() => setState('expired')}>Review: preview expired link</button>
        </>
      )}
    </AuthShell>
  );
}
