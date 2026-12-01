import { asset } from '@/lib/basePath';
import Link from 'next/link';
import FooterCta from './FooterCta';
import { CATEGORIES, COMPANY } from '@/lib/data';

export default function Footer() {
  return (
    <footer>
      <section style={{ background: 'var(--gradient-brand-band)', color: '#fff' }}>
        <div className="container row between wrap" style={{ paddingBlock: 'clamp(40px, 5vw, 64px)', gap: 24 }}>
          <div className="stack" style={{ gap: 8, maxWidth: 620 }}>
            <span className="eyebrow" style={{ color: 'rgb(255 255 255 / .75)' }}>For retailers &amp; shops</span>
            <h2 className="text-h2" style={{ margin: 0 }}>Order for your shop at one common price.</h2>
          </div>
          <FooterCta />
        </div>
      </section>
      <div className="footer">
        <div className="container footer-grid" style={{ paddingBlock: 56 }}>
          <div className="footer-brand stack" style={{ gap: 16, maxWidth: 320 }}>
            <img src={asset('/logo.png')} alt="Elegance Foods" style={{ height: 52, width: 'auto', alignSelf: 'flex-start' }} />
            <p style={{ margin: 0, color: 'rgb(255 255 255 / .7)', fontSize: 14, lineHeight: 1.6 }}>
              Home-style curry powders, squashes and jams — supplied to shops by the box since 2020.
            </p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link className="footer-link" href="/products/">All products</Link></li>
              <li><Link className="footer-link" href="/offers/">Offers</Link></li>
              {CATEGORIES.map((c) => (
                <li key={c.slug}><Link className="footer-link" href={'/products/?category=' + c.slug}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Account</h4>
            <ul>
              <li><Link className="footer-link" href="/register/">Register shop</Link></li>
              <li><Link className="footer-link" href="/login/">Login</Link></li>
              <li><Link className="footer-link" href="/cart/">Cart</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link className="footer-link" href="/about/">About Us</Link></li>
              <li><Link className="footer-link" href="/contact/">Contact Us</Link></li>
              <li><Link className="footer-link" href="/terms/">Terms &amp; Conditions</Link></li>
              <li><Link className="footer-link" href="/privacy/">Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <ul>
              <li><a className="footer-link" href={'tel:' + COMPANY.phone.replace(/\s/g, '')}>{COMPANY.phone}</a></li>
              <li><a className="footer-link" href={'mailto:' + COMPANY.email}>{COMPANY.email}</a></li>
              <li style={{ color: 'rgb(255 255 255 / .75)' }}>{COMPANY.address}</li>
            </ul>
          </div>
        </div>
        <div className="container row between wrap" style={{ borderTop: '1px solid rgb(255 255 255 / .14)', paddingBlock: 20, fontSize: 13, color: 'rgb(255 255 255 / .6)' }}>
          <span>© 2026 Elegance Foods. All rights reserved.</span>
          <span className="row" style={{ gap: 20 }}>
            <Link className="footer-link" href="/privacy/">Privacy policy</Link>
            <Link className="footer-link" href="/terms/">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
