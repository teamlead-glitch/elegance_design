import Image from 'next/image';
import Link from 'next/link';
import Icon from './Icon';
import { CATEGORIES } from '@/lib/data';

export function Breadcrumbs({ items, inverse }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={'breadcrumbs' + (inverse ? ' breadcrumbs-inverse' : '')}>
        {items.map((it, i) => (
          <li key={i} className="row" style={{ gap: 8 }}>
            {it.href ? <Link href={it.href}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHeader({ eyebrow, title, lead, href, linkLabel = 'View All', inverse }) {
  return (
    <div className="row between wrap" style={{ alignItems: 'flex-end', marginBottom: 32, gap: 20 }}>
      <div className="stack" style={{ gap: 10, maxWidth: 640 }}>
        {eyebrow && <span className="eyebrow" style={inverse ? { color: 'rgb(255 255 255 / .7)' } : { color: 'var(--primary-700)' }}>{eyebrow}</span>}
        <h2 className="text-h2" style={{ margin: 0 }}>{title}</h2>
        {lead && <p className="text-lead" style={{ margin: 0, ...(inverse ? { color: 'rgb(255 255 255 / .75)' } : {}) }}>{lead}</p>}
      </div>
      {href && (
        <Link href={href} className={'btn ' + (inverse ? 'btn-outline-inverse' : 'btn-outline')}>
          {linkLabel}
          <Icon name="arrow-right" size={16} className="btn-icon btn-icon-end" />
        </Link>
      )}
    </div>
  );
}

// Cover-cropped photo inside a design-system image frame. The frame keeps its
// background (tint / gradient) as the loading placeholder, so layout never shifts.
export function Photo({ src, alt = '', ratio, sizes = '100vw', priority, label, className = '', style, imgStyle }) {
  return (
    <div className={'image-frame ' + className} style={{ aspectRatio: ratio, ...style }}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover', ...imgStyle }} />
      {label && <span className="image-frame-label">{label}</span>}
    </div>
  );
}

export function ProductImage({ product, src, alt, ratio = '4 / 3', sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw', priority, label, className = '', style }) {
  const cat = CATEGORIES.find((c) => c.slug === product.category);
  return (
    <Photo
      src={src || product.image}
      alt={alt ?? product.name}
      ratio={ratio}
      sizes={sizes}
      priority={priority}
      label={label}
      className={className}
      style={{ background: cat.tint, ...style }}
    />
  );
}

export function Check({ checked, onChange, children, count, required, name }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={onChange} required={required} name={name} />
      <span className="check-box"><Icon name="check" size={12} strokeWidth={3} /></span>
      <span>{children}</span>
      {count !== undefined && <span className="check-count">{count}</span>}
    </label>
  );
}

export function Field({ label, optional, hint, children, className }) {
  return (
    <label className={'field-label ' + (className || '')}>
      <span className="label-text">
        {label} {optional && <span className="label-optional">(optional)</span>}
      </span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

export function Qty({ value, onChange, min = 1, label = 'Quantity' }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease"><Icon name="minus" size={16} /></button>
      <input type="number" inputMode="numeric" value={value} min={min} aria-label={label} onChange={(e) => onChange(Math.max(min, parseInt(e.target.value || '0', 10) || min))} />
      <button type="button" onClick={() => onChange(value + 1)} aria-label="Increase"><Icon name="plus" size={16} /></button>
    </div>
  );
}

export function PageIntro({ crumbs, title, lead, children }) {
  return (
    <section className="section-sm section-muted">
      <div className="container stack" style={{ gap: 14 }}>
        {crumbs && <Breadcrumbs items={crumbs} />}
        <h1 className="text-h1" style={{ margin: 0 }}>{title}</h1>
        {lead && <p className="text-lead" style={{ margin: 0, maxWidth: 640 }}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}
