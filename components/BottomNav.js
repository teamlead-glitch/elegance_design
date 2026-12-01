'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from './Icon';
import { useStore } from './store';
import { SHOP } from '@/lib/data';

// Pages with their own sticky action bar hide the tab bar (product detail, checkout).
export const HIDE_ON = [/^\/products\/[^/]+\/?$/, /^\/checkout\/?$/];

export const openMenu = () => window.dispatchEvent(new Event('ef:menu'));

export default function BottomNav() {
  const path = usePathname() || '/';
  const { lines, isApproved } = useStore();
  if (HIDE_ON.some((r) => r.test(path))) return null;

  const tabs = [
    { href: '/', label: 'Home', icon: 'grid', active: path === '/' },
    { href: '/products/', label: 'Products', icon: 'package', active: path.startsWith('/products') },
    { href: '/offers/', label: 'Offers', icon: 'offer', active: path.startsWith('/offers') },
    { href: isApproved ? '/cart/' : '/login/', label: 'Cart', icon: 'bag', active: path.startsWith('/cart'), badge: isApproved ? lines.length : 0 },
  ];

  return (
    <>
      <div className="bnav-spacer" aria-hidden="true" />
      <nav className="bnav" aria-label="Quick navigation">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href} className="bnav-item" aria-current={t.active ? 'page' : undefined}>
            <span className="bnav-icon">
              <Icon name={t.icon} size={22} strokeWidth={t.active ? 2.1 : 1.75} />
              {t.badge > 0 && <span className="bnav-badge">{t.badge}</span>}
            </span>
            <span className="bnav-label">{t.label}</span>
          </Link>
        ))}
        <button type="button" className="bnav-item" onClick={openMenu} aria-label="Account and menu">
          <span className="bnav-icon">
            {isApproved ? <span className="bnav-avatar">{SHOP.initials}</span> : <Icon name="user-plus" size={22} />}
          </span>
          <span className="bnav-label">Account</span>
        </button>
      </nav>
    </>
  );
}
