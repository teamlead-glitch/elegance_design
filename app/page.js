import Link from 'next/link';
import Icon from '@/components/Icon';
import ProductCard from '@/components/ProductCard';
import CardSlider from '@/components/CardSlider';
import HeroSlider from '@/components/HeroSlider';
import Image from 'next/image';
import { Photo, SectionHeader } from '@/components/ui';
import { BRANDS, CATEGORIES, PRODUCTS } from '@/lib/data';

const STEPS = [
  { n: '01', who: 'You', icon: 'user-plus', t: 'Register your shop', d: 'Share your shop and contact details and create a login.' },
  { n: '02', who: 'Our team', icon: 'clipboard', t: 'Account approved', d: 'We review your shop and email you once you’re approved.' },
  { n: '03', who: 'You', icon: 'bag', t: 'Order', d: 'Add products to your cart and submit; offers applied automatically.' },
  { n: '04', who: 'Our team', icon: 'truck', t: 'Processed & delivered', d: 'Email updates at every step, from New to Delivered.' },
];

export default function Home() {
  const offers = PRODUCTS.filter((p) => p.offer).slice(0, 4);
  const arrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <>
      <HeroSlider />

      <section className="stats-band">
        <div className="container stats">
          {[['package', '60+', 'Products by the box'], ['grid', '3', 'Brands, one catalogue'], ['store', '250+', 'Partner shops'], ['rupee', 'One', 'Common price for every shop']].map(([ic, v, l]) => (
            <div key={l} className="stat-item">
              <span className="stat-icon"><Icon name={ic} size={22} /></span>
              <div className="stack" style={{ gap: 2, minWidth: 0 }}>
                <span className="stat-value">{v}</span>
                <span className="text-sm text-muted">{l}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Buy X get Y free" title="Current offers" lead="Free boxes are calculated and added to your basket automatically." href="/offers/" />
          <CardSlider label="Current offers">
            {offers.map((p) => <ProductCard key={p.sku} product={p} />)}
          </CardSlider>

          <div className="hero hero-photo hero-brand-photo promo-banner">
            <Image src="/images/banners/offers-hero.webp" alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="hero-media" />
            <div className="stack promo-copy">
              <span className="badge promo-badge"><Icon name="offer" size={14} /> Buy X get Y free</span>
              <h3 className="text-h2" style={{ margin: 0, color: '#fff' }}>Buy more, get boxes free.</h3>
              <p className="promo-text">Offers across curry powders, squashes and fruit jams — free boxes are added to your basket automatically.</p>
              <Link href="/offers/" className="btn btn-inverse btn-lg promo-cta">View All Offers <Icon name="arrow-right" size={18} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeader eyebrow="Our range" title="Shop by brand" href="/products/" linkLabel="All Products" />
          <CardSlider label="Shop by brand" className="card-slider-brands">
            {BRANDS.map((b) => (
              <article key={b.slug} className="card card-interactive group">
                <Photo src={b.image} alt={b.imageAlt} ratio="16 / 10" sizes="(min-width: 640px) 33vw, 50vw" className="card-inset card-media" />
                <div className="card-body row" style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  <span className="avatar avatar-lg brand-avatar" style={{ background: 'var(--primary-50)', color: 'var(--primary-700)', fontWeight: 700 }}>{b.initial}</span>
                  <div className="stack" style={{ gap: 2, flex: 1, minWidth: 0 }}>
                    <h3 className="text-h4" style={{ margin: 0 }}>
                      <Link href={'/products/?brand=' + b.slug} className="card-link">{b.name}</Link>
                    </h3>
                    <span className="text-sm text-muted">{b.subtitle}</span>
                  </div>
                  <Icon name="arrow-right" size={20} className="brand-arrow" />
                </div>
              </article>
            ))}
          </CardSlider>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Just added" title="New arrivals" href="/products/" />
          <CardSlider label="New arrivals">
            {arrivals.map((p) => <ProductCard key={p.sku} product={p} />)}
          </CardSlider>
        </div>
      </section>

      <section className="section section-inverse">
        <div className="container">
          <div className="steps-head">
            <div className="stack" style={{ gap: 16 }}>
              <span className="steps-eyebrow"><span aria-hidden="true" /> How ordering works</span>
              <h2 className="text-h2" style={{ margin: 0 }}>From registration to delivery in four steps</h2>
            </div>
            <p className="steps-lead">No payment online. Once your shop is approved, you place orders and we keep you posted by email.</p>
          </div>
          <div className="steps">
            {STEPS.map((s) => (
              <div key={s.n} className="stack" style={{ gap: 14, padding: 24, borderRadius: 'var(--radius-xl)', background: 'rgb(255 255 255 / .06)', border: '1px solid rgb(255 255 255 / .1)' }}>
                <div className="row between">
                  <span style={{ display: 'grid', placeItems: 'center', width: 44, height: 44, borderRadius: 12, background: 'var(--color-primary)' }}><Icon name={s.icon} size={20} /></span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgb(255 255 255 / .5)' }}>{s.n} · {s.who}</span>
                </div>
                <h3 className="text-h4" style={{ margin: 0 }}>{s.t}</h3>
                <p style={{ margin: 0, color: 'rgb(255 255 255 / .72)', fontSize: 15, lineHeight: 1.55 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <Photo src="/images/banners/kitchen.webp" alt="Vegetables being stirred with a wooden spoon in a pan in a home kitchen" ratio="4 / 3" sizes="(min-width: 1024px) 50vw, 100vw" style={{ borderRadius: 'var(--radius-2xl)' }} />
          <div className="stack" style={{ gap: 20 }}>
            <span className="eyebrow" style={{ color: 'var(--primary-700)' }}>Why Elegance</span>
            <h2 className="text-h2" style={{ margin: 0 }}>Made the way it’s made at home.</h2>
            <p className="text-lead" style={{ margin: 0 }}>Small-batch blends and fruit preserves, packed for retail shelves and supplied directly to your shop.</p>
            {[['leaf', 'Traditional recipes', 'Spices roasted and ground in small batches.'], ['shield', 'Consistent quality', 'Every batch checked before it leaves the kitchen.'], ['truck', 'Direct to your shop', 'One common price, delivered with email updates.']].map(([ic, t, d]) => (
              <div key={t} className="row" style={{ alignItems: 'flex-start', gap: 14 }}>
                <span style={{ display: 'grid', placeItems: 'center', width: 44, height: 44, borderRadius: 12, background: 'var(--primary-50)', color: 'var(--primary-700)', flexShrink: 0 }}><Icon name={ic} size={20} /></span>
                <div className="stack" style={{ gap: 2 }}>
                  <strong>{t}</strong>
                  <span className="text-sm text-muted">{d}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeader eyebrow="Categories" title="Shop by category" href="/products/" linkLabel="All Products" />
          <div className="grid-auto grid-fill" style={{ '--grid-min': '260px' }}>
            {CATEGORIES.map((c) => (
              <article key={c.slug} className="card card-interactive group">
                <Photo src={c.image} alt={c.imageAlt} ratio="16 / 10" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="card-inset card-media" style={{ background: c.tint }} />
                <div className="card-body row" style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <div className="stack" style={{ gap: 2, flex: 1 }}>
                    <h3 className="text-h4" style={{ margin: 0 }}>
                      <Link href={'/products/?category=' + c.slug} className="card-link">{c.name}</Link>
                    </h3>
                    <span className="text-sm text-muted">{PRODUCTS.filter((p) => p.category === c.slug).length} products · {c.blurb}</span>
                  </div>
                  <Icon name="arrow-right" size={20} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
