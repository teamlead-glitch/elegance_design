import Image from 'next/image';
import Icon from '@/components/Icon';
import { Breadcrumbs } from '@/components/ui';
import { COMPANY } from '@/lib/data';

export const metadata = { title: 'Contact Us' };

export default function Contact() {
  const cards = [
    ['phone', 'Call', COMPANY.phone, 'Mon–Sat, 9:00–6:00', 'Call Now', 'tel:' + COMPANY.phone.replace(/\s/g, '')],
    ['mail', 'Email', COMPANY.email, 'We reply within 1 working day', 'Send Email', 'mailto:' + COMPANY.email],
    ['pin', 'Visit', 'Industrial Estate, Kerala', 'PIN 680000', 'Get Directions', 'https://maps.google.com/?q=Elegance+Foods'],
  ];
  return (
    <>
      <section className="home-hero hero hero-photo hero-brand-photo shop-hero">
        <Image src="/images/banners/contact-facet.webp" alt="" fill priority sizes="100vw" className="hero-media" />
        <div className="container stack shop-hero-inner">
          <Breadcrumbs inverse items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />
          <span className="badge shop-hero-badge"><Icon name="phone" size={14} /> We’re here to help</span>
          <h1 className="text-display shop-hero-title">Talk to our team.</h1>
          <p className="text-lead lead shop-hero-lead">For orders, registration or product questions — call, email or visit.</p>
        </div>
      </section>
      <section className="section-sm">
        <div className="container stack" style={{ gap: 28 }}>
          <div className="grid-auto grid-fill" style={{ '--grid-min': '260px' }}>
            {cards.map(([ic, k, v, s, b, href]) => (
              <div key={k} className="card card-outline card-padded" style={{ gap: 10 }}>
                <span style={{ width: 48, height: 48, borderRadius: 12, display: 'grid', placeItems: 'center', background: 'var(--primary-50)', color: 'var(--primary-700)' }}><Icon name={ic} size={22} /></span>
                <span className="eyebrow">{k}</span>
                <strong style={{ fontSize: 18, wordBreak: 'break-word' }}>{v}</strong>
                <span className="text-sm text-muted">{s}</span>
                <a href={href} className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start', marginTop: 8 }} target={ic === 'pin' ? '_blank' : undefined} rel="noreferrer">{b}</a>
              </div>
            ))}
          </div>
          <div className="grid-2" style={{ gap: 24 }}>
            <a href="https://maps.google.com/?q=Kochi,Kerala" target="_blank" rel="noopener noreferrer" className="image-frame contact-map" aria-label="Map of Kochi — open in Google Maps (opens in a new tab)">
              <Image src="/images/contact/map-kochi.webp" alt="Map of Kochi, Kerala with the Elegance Foods location marked" fill sizes="(min-width: 1024px) 560px, 100vw" style={{ objectFit: 'cover' }} />
              <span className="contact-map-cta"><Icon name="navigate" size={15} /> Open in Google Maps</span>
            </a>
            <div className="card card-outline card-padded" style={{ gap: 14 }}>
              <h2 className="text-h4" style={{ margin: 0 }}>Elegance Foods office</h2>
              <p className="text-muted" style={{ margin: 0 }}>{COMPANY.address}</p>
              <dl className="dl" style={{ margin: 0 }}>
                {[['Mon–Fri', '9:00 – 6:00'], ['Saturday', '9:00 – 1:00'], ['Sunday', 'Closed']].map(([d, h]) => (
                  <div key={d} className="dl-row"><dt>{d}</dt><dd>{h}</dd></div>
                ))}
              </dl>
              <a href="https://maps.google.com/?q=Elegance+Foods" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ marginTop: 'auto' }}><Icon name="navigate" size={16} /> Open in Google Maps</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
