import { asset } from '@/lib/basePath';
import Link from 'next/link';
import Icon from './Icon';
import { Photo } from './ui';

export default function AuthShell({ children, quote = 'Order your shop’s stock in minutes — offers applied automatically.' }) {
  return (
    <section className="auth-split">
      <div className="container auth-main">
        <div className="stack" style={{ gap: 20, width: '100%', maxWidth: 420, marginInline: 'auto' }}>
          <Link href="/" className="text-sm row auth-back" style={{ gap: 6, color: 'var(--color-text-muted)', textDecoration: 'none' }}><Icon name="arrow-left" size={16} /> Back to site</Link>
          {children}
        </div>
      </div>
      <div className="auth-art" style={{ background: 'var(--gradient-primary-panel)', padding: 40, flexDirection: 'column', justifyContent: 'space-between', color: '#fff' }}>
        <img src={asset('/logo.png')} alt="" style={{ height: 64, width: 'auto', alignSelf: 'flex-start', filter: 'drop-shadow(0 8px 20px rgb(0 0 0 / .25))' }} />
        <Photo src="/images/banners/auth-panel.webp" alt="Steel masala tin of turmeric, chilli and spice blends" sizes="(min-width: 1024px) 45vw, 1px" style={{ flex: 1, minHeight: 260, margin: '32px 0', background: 'rgb(255 255 255 / .08)', borderRadius: 'var(--radius-2xl)', boxShadow: '0 30px 60px -20px rgb(0 0 0 / .4)' }} />
        <div className="glass-panel" style={{ borderRadius: 'var(--radius-xl)', padding: 24, maxWidth: 420 }}>
          <p className="text-serif" style={{ margin: 0, fontSize: 24, lineHeight: 1.3 }}>“{quote}”</p>
          <span style={{ fontSize: 13, color: 'rgb(255 255 255 / .75)' }}>— Elegance Foods</span>
        </div>
      </div>
    </section>
  );
}
