import Image from 'next/image';
import Icon from '@/components/Icon';
import { Breadcrumbs, Photo } from '@/components/ui';

export const metadata = { title: 'About Us' };

const VALUES = [
  ['leaf', 'Traditional recipes', 'Blends built on recipes made at home for generations.'],
  ['shield', 'Consistent quality', 'Every batch is checked before it leaves our kitchen.'],
  ['store', 'Fair to every shop', 'One common price, whether you order 10 boxes or 100.'],
];

export default function About() {
  return (
    <>
      <section className="home-hero hero hero-photo hero-brand-photo shop-hero">
        <Image src="/images/banners/about-facet.webp" alt="" fill priority sizes="100vw" className="hero-media" />
        <div className="container stack shop-hero-inner">
          <Breadcrumbs inverse items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
          <span className="badge shop-hero-badge"><Icon name="leaf" size={14} /> Since 2020</span>
          <h1 className="text-display shop-hero-title">Home-style recipes, made for every shop shelf.</h1>
          <p className="text-lead lead shop-hero-lead">Elegance Foods makes curry powders, squashes and fruit jams, and supplies them directly to retail shops by the box.</p>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container grid-2">
          <div className="stack" style={{ gap: 14 }}>
            <span className="eyebrow" style={{ color: 'var(--primary-700)' }}>Our story</span>
            <h2 className="text-h2" style={{ margin: 0 }}>Started in a home kitchen.</h2>
            <div style={{ marginTop: 12 }}>
              <span style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-0.04em', color: 'var(--primary-700)' }}>2020</span>
              <div className="text-muted">Making home-style flavours since</div>
            </div>
          </div>
          <div className="stack" style={{ gap: 18 }}>
            <p className="text-lead" style={{ margin: 0 }}>What began as a few family spice blends is now a range of curry powders, squashes and jams on shop shelves across the region.</p>
            <p className="text-lead" style={{ margin: 0 }}>We still roast and grind in small batches, and we work directly with shop owners so every order is handled personally.</p>
          </div>
        </div>
        <div className="container" style={{ marginTop: 'clamp(32px, 5vw, 56px)' }}>
          <Photo src="/images/banners/about-story.webp" alt="Brass bowls heaped with ground spices and dried flowers" ratio="21 / 9" sizes="(min-width: 1280px) 1200px, 100vw" className="about-banner" style={{ borderRadius: 'var(--radius-2xl)' }} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="stack" style={{ gap: 10, marginBottom: 32 }}>
            <span className="eyebrow" style={{ color: 'var(--primary-700)' }}>What we stand for</span>
            <h2 className="text-h2" style={{ margin: 0 }}>How we work</h2>
          </div>
          <div className="grid-auto grid-fill" style={{ '--grid-min': '260px' }}>
            {VALUES.map(([ic, t, d]) => (
              <div key={t} className="card card-outline card-padded" style={{ gap: 14 }}>
                <span style={{ width: 48, height: 48, borderRadius: 12, display: 'grid', placeItems: 'center', background: 'var(--primary-50)', color: 'var(--primary-700)' }}><Icon name={ic} size={22} /></span>
                <h3 className="text-h4" style={{ margin: 0 }}>{t}</h3>
                <p className="text-muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
