import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container stack" style={{ alignItems: 'center', textAlign: 'center', gap: 14 }}>
        <span className="eyebrow">404</span>
        <h1 className="text-h2" style={{ margin: 0 }}>We couldn’t find that page.</h1>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}
