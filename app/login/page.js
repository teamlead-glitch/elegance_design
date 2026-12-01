'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import AuthShell from '@/components/AuthShell';
import Icon from '@/components/Icon';
import { Check, Field } from '@/components/ui';
import { useStore } from '@/components/store';
import { SHOP } from '@/lib/data';

export default function LoginPage() {
  const router = useRouter();
  const { setAuth, notify } = useStore();
  const [show, setShow] = useState(false);
  const [keep, setKeep] = useState(true);
  const [next, setNext] = useState('');
  useEffect(() => { const n = new URLSearchParams(window.location.search).get('next'); if (n === 'cart' || n === 'checkout') setNext(n); }, []);

  const submit = (e) => {
    e.preventDefault();
    setAuth('approved');
    notify('Welcome back, ' + SHOP.contact);
    router.push(next ? '/' + next + '/' : '/');
  };

  return (
    <AuthShell>
      <h1 className="text-h2" style={{ margin: 0, fontWeight: 600 }}>Welcome back</h1>
      <p className="text-muted" style={{ margin: 0 }}>Login to your shop account to place orders.</p>
      {next && (
        <div className="alert alert-info" role="status">
          <span className="alert-icon"><Icon name="bag" size={18} /></span>
          <span>Please log in to view your {next === 'cart' ? 'cart' : 'order'}. The cart is available to approved shops.</span>
        </div>
      )}
      <form className="stack" style={{ gap: 16 }} onSubmit={submit}>
        <Field label="Email"><input className="input" type="email" required autoComplete="email" placeholder="you@example.com" defaultValue={SHOP.email} /></Field>
        <label className="field-label">
          <span className="row between"><span className="label-text">Password</span><Link href="/forgot-password/" className="text-sm">Forgot password?</Link></span>
          <span className="input-wrap">
            <input className="input" type={show ? 'text' : 'password'} required autoComplete="current-password" defaultValue="password" />
            <button type="button" className="icon-btn icon-btn-sm input-action" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}><Icon name={show ? 'eye-off' : 'eye'} size={16} /></button>
          </span>
        </label>
        <Check checked={keep} onChange={() => setKeep(!keep)}>Keep me logged in</Check>
        <button type="submit" className="btn btn-primary btn-lg btn-block">Login</button>
      </form>
      <div className="row" style={{ gap: 12 }}><span style={{ flex: 1, height: 1, background: 'var(--color-border)' }} /><span className="text-caption">New to Elegance?</span><span style={{ flex: 1, height: 1, background: 'var(--color-border)' }} /></div>
      <Link href="/register/" className="btn btn-outline btn-block">Register Your Shop</Link>
    </AuthShell>
  );
}
