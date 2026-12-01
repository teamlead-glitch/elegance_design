'use client';
import { useEffect } from 'react';
import Icon from './Icon';

// Mobile bottom sheet with a drag-handle look, scrollable body and a sticky footer.
export default function BottomSheet({ open, onClose, title, children, footer }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="bsheet-root" role="dialog" aria-modal="true" aria-label={title}>
      <div className="bsheet-backdrop" onClick={onClose} />
      <div className="bsheet">
        <div className="bsheet-handle" aria-hidden="true" />
        <div className="bsheet-head">
          <strong>{title}</strong>
          <button type="button" className="hdr-btn" aria-label="Close" onClick={onClose}><Icon name="x" size={20} /></button>
        </div>
        <div className="bsheet-body">{children}</div>
        {footer && <div className="bsheet-foot">{footer}</div>}
      </div>
    </div>
  );
}
