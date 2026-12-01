'use client';
import { asset } from '@/lib/basePath';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useStore } from './store';
import { HIDE_ON } from './BottomNav';
import { openSearch } from './SearchSheet';
import AccountSheets from './AccountSheets';
import { COMPANY, SHOP } from '@/lib/data';

const LINKS = [
  { href: '/', label: 'Home', icon: 'grid' },
  { href: '/products/', label: 'Products', icon: 'package' },
  { href: '/offers/', label: 'Offers', icon: 'offer' },
  { href: '/about/', label: 'About Us', icon: 'leaf' },
  { href: '/contact/', label: 'Contact Us', icon: 'phone' },
];

function isActive(path, href) {
  if (href === '/') return path === '/';
  return path.startsWith(href);
}

export default function Header() {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [acct, setAcct] = useState(false);
  const [acctSheet, setAcctSheet] = useState(null); // 'edit' | 'password'
  const openAcct = (m) => { setAcct(false); setOpen(false); setAcctSheet(m); };
  const acctRef = useRef(null);
  const { lines, isApproved, setAuth, notify } = useStore();

  useEffect(() => { setOpen(false); setAcct(false); }, [path]);
  const cartHref = isApproved ? '/cart/' : '/login/';
  const cartCount = isApproved ? lines.length : 0;
  const logout = () => { setAuth('guest'); setOpen(false); setAcct(false); notify('You’re logged out'); };

  // Desktop account dropdown: close on outside click / Escape
  useEffect(() => {
    if (!acct) return;
    const onDown = (e) => { if (acctRef.current && !acctRef.current.contains(e.target)) setAcct(false); };
    const onKey = (e) => e.key === 'Escape' && setAcct(false);
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); window.removeEventListener('keydown', onKey); };
  }, [acct]);
  const hasBnav = !HIDE_ON.some((r) => r.test(path));

  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener('ef:menu', on);
    return () => window.removeEventListener('ef:menu', on);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Side menu: lock page scroll and close on Escape while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      <header className={'site-header' + (scrolled ? ' is-scrolled' : '') + (hasBnav ? ' has-bnav' : '')}>
        <div className="site-bar">
          <Link href="/" aria-label="Elegance Foods home" className="site-logo">
            <img src={asset('/logo.png')} alt="Elegance Foods" width="99" height="44" />
          </Link>
          <nav aria-label="Main">
            <ul className="navbar-links site-links">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="site-link" aria-current={isActive(path, l.href) ? 'page' : undefined}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-actions">
            <button type="button" className="hdr-btn hdr-search" aria-label="Search products" onClick={openSearch}><Icon name="search" size={19} /><span className="hdr-search-label">Search products…</span></button>
            {isApproved ? (
              <div className="acct" ref={acctRef}>
                <button type="button" className="nav-account" aria-haspopup="menu" aria-expanded={acct} onClick={() => setAcct((v) => !v)}>
                  <span className="avatar avatar-sm" aria-hidden="true">{SHOP.initials}</span>
                  <span className="nav-account-name">{SHOP.contact}</span>
                  <Icon name="chevron-down" size={16} className="acct-chev" />
                </button>
                {acct && (
                  <div className="acct-menu" role="menu" aria-label="My account">
                    <div className="acct-head">
                      <span className="avatar avatar-lg" aria-hidden="true">{SHOP.initials}</span>
                      <span className="stack" style={{ gap: 2, minWidth: 0 }}>
                        <strong>{SHOP.contact}</strong>
                        <span className="text-xs text-muted" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{SHOP.email}</span>
                      </span>
                    </div>
                    <span className="acct-label">My account</span>
                    <button type="button" role="menuitem" className="acct-item" onClick={() => openAcct('edit')}><Icon name="pencil" size={17} /> Edit info</button>
                    <button type="button" role="menuitem" className="acct-item" onClick={() => openAcct('password')}><Icon name="key" size={17} /> Change password</button>
                    <button type="button" role="menuitem" className="acct-item acct-logout" onClick={logout}><Icon name="logout" size={17} /> Log out</button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login/" className="btn btn-ghost btn-sm navbar-cta">Login</Link>
                <Link href="/register/" className="btn btn-primary btn-sm navbar-cta" style={{ borderRadius: 999 }}>Register Shop</Link>
              </>
            )}
            <Link href={cartHref} className="hdr-btn hdr-btn-cart" aria-label={isApproved ? 'Cart, ' + cartCount + ' products' : 'Cart — login to order'}>
              <Icon name="bag" size={19} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
            <button type="button" className="hdr-btn navbar-menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <Icon name="menu" size={20} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="sheet-root" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sheet-backdrop" onClick={() => setOpen(false)} />
          <aside className="sheet-panel">
            <div className="sheet-head">
              <img src={asset('/logo.png')} alt="Elegance Foods" style={{ height: 38, width: 'auto' }} />
              <button type="button" className="hdr-btn" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="x" size={20} /></button>
            </div>

            {isApproved && (
              <div className="drawer-account">
                <span className="avatar avatar-lg" aria-hidden="true">{SHOP.initials}</span>
                <strong style={{ fontSize: 17, lineHeight: 1.3, minWidth: 0, flex: 1 }}>{SHOP.contact}</strong>
              </div>
            )}
            {isApproved && (
              <div className="sheet-acct-links">
                <button type="button" className="sheet-acct-btn" onClick={() => openAcct('edit')}><Icon name="pencil" size={16} /> Edit info</button>
                <button type="button" className="sheet-acct-btn" onClick={() => openAcct('password')}><Icon name="key" size={16} /> Change password</button>
              </div>
            )}

            <nav className="sheet-nav" aria-label="Menu">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="sheet-link" aria-current={isActive(path, l.href) ? 'page' : undefined}>
                  <span className="sheet-link-icon"><Icon name={l.icon} size={18} /></span>
                  <span style={{ flex: 1 }}>{l.label}</span>
                  <Icon name="chevron-right" size={18} className="sheet-link-chev" />
                </Link>
              ))}
              <Link href={cartHref} className="sheet-link" aria-current={isActive(path, '/cart/') ? 'page' : undefined}>
                <span className="sheet-link-icon"><Icon name="bag" size={18} /></span>
                <span style={{ flex: 1 }}>{isApproved ? 'Cart' : 'Cart (login to order)'}</span>
                {cartCount > 0 && <span className="badge badge-solid badge-primary">{cartCount}</span>}
                <Icon name="chevron-right" size={18} className="sheet-link-chev" />
              </Link>
            </nav>

            <div className="sheet-foot">
              {isApproved ? (
                <button type="button" className="btn btn-outline btn-block" onClick={logout}>
                  <Icon name="logout" size={16} /> Log out
                </button>
              ) : (
                <>
                  <Link href="/register/" className="btn btn-primary btn-lg btn-block">Register Your Shop</Link>
                  <Link href="/login/" className="btn btn-outline btn-block">Login</Link>
                </>
              )}
              <a href={'tel:' + COMPANY.phone.replace(/\s/g, '')} className="sheet-help"><Icon name="phone" size={14} /> Need help? {COMPANY.phone}</a>
            </div>
          </aside>
        </div>
      )}
      <AccountSheets mode={acctSheet} onClose={() => setAcctSheet(null)} />
    </>
  );
}
