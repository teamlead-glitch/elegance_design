'use client';
import { useEffect, useState } from 'react';
import BottomSheet from './BottomSheet';
import Icon from './Icon';
import { Field } from './ui';
import { useStore } from './store';
import { SHOP } from '@/lib/data';

// "Edit info" and "Change password" forms from the account menu.
// Bottom sheet on phones, centred panel on desktop. Static UI — saving shows a confirmation.
export default function AccountSheets({ mode, onClose }) {
  const { notify } = useStore();
  const [error, setError] = useState('');
  const [show, setShow] = useState(false);
  useEffect(() => { setError(''); setShow(false); }, [mode]);

  const saveInfo = (e) => {
    e.preventDefault();
    onClose();
    notify('Your details have been saved');
  };

  const savePassword = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get('next') !== f.get('confirm')) return setError('New passwords don’t match.');
    if (f.get('next') === f.get('current')) return setError('Choose a password different from your current one.');
    onClose();
    notify('Password changed');
  };

  if (mode === 'edit') {
    return (
      <BottomSheet
        open
        onClose={onClose}
        title="Edit info"
        footer={<><button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button><button type="submit" form="acct-edit" className="btn btn-primary" style={{ flex: 1 }}>Save changes</button></>}
      >
        <form id="acct-edit" className="stack" style={{ gap: 14, paddingBottom: 8 }} onSubmit={saveInfo}>
          <Field label="Shop name"><input className="input" required defaultValue={SHOP.name} autoComplete="organization" /></Field>
          <Field label="Contact person"><input className="input" required defaultValue={SHOP.contact} autoComplete="name" /></Field>
          <Field label="Mobile number"><input className="input" required type="tel" inputMode="tel" defaultValue={SHOP.mobile} autoComplete="tel" /></Field>
          <Field label="Email"><input className="input" required type="email" defaultValue={SHOP.email} autoComplete="email" /></Field>
          <Field label="Address"><textarea className="input" required rows={2} defaultValue={SHOP.address} autoComplete="street-address" /></Field>
          <div className="form-grid">
            <Field label="Town / city"><input className="input" required defaultValue={SHOP.town} autoComplete="address-level2" /></Field>
            <Field label="PIN code"><input className="input" required inputMode="numeric" pattern="[0-9]{6}" defaultValue={SHOP.pin} autoComplete="postal-code" /></Field>
          </div>
        </form>
      </BottomSheet>
    );
  }

  if (mode === 'password') {
    const type = show ? 'text' : 'password';
    return (
      <BottomSheet
        open
        onClose={onClose}
        title="Change password"
        footer={<><button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button><button type="submit" form="acct-pass" className="btn btn-primary" style={{ flex: 1 }}>Update password</button></>}
      >
        <form id="acct-pass" className="stack" style={{ gap: 14, paddingBottom: 8 }} onSubmit={savePassword} onChange={() => error && setError('')}>
          <Field label="Current password"><input className="input" name="current" type={type} required autoComplete="current-password" /></Field>
          <Field label="New password" hint="At least 8 characters."><input className="input" name="next" type={type} required minLength={8} autoComplete="new-password" /></Field>
          <Field label="Confirm new password"><input className="input" name="confirm" type={type} required minLength={8} autoComplete="new-password" aria-invalid={error ? 'true' : undefined} /></Field>
          {error && <span className="field-error" role="alert"><Icon name="alert" size={14} /> {error}</span>}
          <button type="button" className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => setShow(!show)}>
            <Icon name={show ? 'eye-off' : 'eye'} size={16} /> {show ? 'Hide passwords' : 'Show passwords'}
          </button>
        </form>
      </BottomSheet>
    );
  }
  return null;
}
