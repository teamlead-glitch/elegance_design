'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import Icon from './Icon';
import { useStore } from './store';

const SLIDES = [
  {
    img: '/images/banners/home-hero.webp',
    alt: 'Whole and ground spices — chillies, turmeric, cardamom and coriander — on a dark table',
    eyebrow: 'Wholesale ordering for shops',
    title: <>Home-style <em>flavours</em> for every shop shelf.</>,
    lead: 'Curry powders and masalas, ground in small batches and supplied to your shop by the box.',
    secondary: { href: '/products/', label: 'Browse Products' },
  },
  {
    img: '/images/banners/hero-squash.webp',
    alt: 'Glasses of chilled mango and lime squash',
    eyebrow: 'Elegance Orchard squashes',
    title: <>Fruit squashes, <em>chilled</em> and ready to sell.</>,
    lead: 'Mango, lime and pineapple in 750 ml bottles — with buy-more, get-free offers on every case.',
    secondary: { href: '/products/?category=squash', label: 'Shop Squashes' },
  },
  {
    img: '/images/banners/hero-jams.webp',
    alt: 'Rows of glass jars filled with fruit preserves',
    eyebrow: 'Fruit jams',
    title: <>Jams made the way it’s <em>made at home.</em></>,
    lead: 'Mixed fruit, strawberry and pineapple jams in 500 g jars, packed for retail shelves.',
    secondary: { href: '/products/?category=fruit-jams', label: 'Shop Fruit Jams' },
  },
];

const DURATION = 5000;

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const { isApproved } = useStore();
  const REGISTER = { href: '/register/', label: 'Register Your Shop' };
  const OFFERS = { href: '/offers/', label: 'View Offers' };
  const [paused, setPaused] = useState(false);
  const go = useCallback((n) => setI((n + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  const s = SLIDES[i];
  return (
    <section
      className={'hs' + (paused ? ' is-paused' : '')}
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {SLIDES.map((sl, n) => (
        <div key={sl.img} className={'hs-bg' + (n === i ? ' is-active' : '')} aria-hidden={n !== i}>
          <Image src={sl.img} alt={n === i ? sl.alt : ''} fill priority={n === 0} sizes="100vw" style={{ objectFit: 'cover' }} />
        </div>
      ))}
      <div className="hs-scrim" aria-hidden="true" />

      <div className="container hs-inner">
        <div className="hs-copy" key={i} aria-live="polite">
          <span className="hs-eyebrow hs-rise" style={{ '--d': '0ms' }}><Icon name="sparkles" size={14} /> {s.eyebrow}</span>
          <h1 className="hs-title hs-rise" style={{ '--d': '90ms' }}>{s.title}</h1>
          <p className="hs-lead hs-rise" style={{ '--d': '180ms' }}>{s.lead}</p>
          <div className="hs-ctas hs-rise" style={{ '--d': '270ms' }}>
            {(isApproved
              ? [s.secondary, OFFERS] // logged-in shops don't need Register
              : i === 0 ? [REGISTER, s.secondary] : [s.secondary, REGISTER]
            ).map((b, n) => n === 0 ? (
              <Link key={b.href} href={b.href} className="hs-btn hs-btn-primary">{b.label} <span className="hs-btn-arrow"><Icon name="arrow-right" size={16} /></span></Link>
            ) : (
              <Link key={b.href} href={b.href} className="hs-btn hs-btn-ghost">{b.label} <Icon name="arrow-right" size={16} /></Link>
            ))}
          </div>
        </div>

        <div className="hs-bottom">
          <div className="hs-dots" role="tablist" aria-label="Choose slide">
            {SLIDES.map((sl, n) => (
              <button key={sl.img} type="button" role="tab" aria-selected={n === i} aria-label={'Slide ' + (n + 1)} onClick={() => go(n)}>
                <span style={n === i ? { animationDuration: DURATION + 'ms' } : undefined} />
              </button>
            ))}
            <span className="hs-count">0{i + 1} <span>/ 0{SLIDES.length}</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}
