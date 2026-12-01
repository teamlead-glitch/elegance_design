import { Breadcrumbs } from './ui';

/* `html` simulates the rich-text content saved by the admin; it is rendered as-is. */
export default function LegalPage({ title, updated, html }) {
  return (
    <section className="section-sm">
      <div className="container" style={{ maxWidth: 'calc(760px + 2 * var(--gutter))' }}>
        <div className="stack" style={{ gap: 12, paddingBottom: 24, borderBottom: '1px solid var(--color-border)' }}>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: title }]} />
          <h1 className="text-h1" style={{ margin: 0 }}>{title}</h1>
          <span className="text-caption">Last updated {updated}</span>
        </div>
        <article className="legal-body" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </section>
  );
}
