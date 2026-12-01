import LegalPage from '@/components/LegalPage';

export const metadata = { title: 'Terms & Conditions' };

const HTML = `
<h2>1. Introduction</h2>
<p>These terms apply to shops that register and order on the Elegance Foods website.</p>
<h2>2. Shop accounts &amp; approval</h2>
<p>Each shop has one login. Ordering is enabled only after our team approves the registration.</p>
<h2>3. Orders &amp; stock</h2>
<p>Orders are placed in boxes and are subject to available stock at the time of submission.</p>
<h2>4. Offers</h2>
<p>Buy X Get Y offers are applied automatically per product and may change without notice.</p>
<h2>5. Payment &amp; delivery</h2>
<p>No online payment is taken. Payment and delivery are arranged directly with Elegance Foods.</p>
<h2>6. Changes to these terms</h2>
<p>We may update these terms. The date above shows the latest version.</p>
`;

export default function Terms() {
  return <LegalPage title="Terms & Conditions" updated="25 November 2026" html={HTML} />;
}
