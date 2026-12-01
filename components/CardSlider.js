'use client';
import { Children, useEffect, useRef, useState } from 'react';

// Swipeable card row: 2 cards per view on mobile, 3 on tablet (native scroll-snap),
// and a normal grid from 1024px up. Dots show/jump between pages below desktop.
export default function CardSlider({ children, label = 'Products', className = '' }) {
  const track = useRef(null);
  const count = Children.count(children);
  const [perView, setPerView] = useState(2);
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(count / perView));

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const first = el.firstElementChild;
      if (!first) return;
      const pv = Math.max(1, Math.round(el.clientWidth / first.getBoundingClientRect().width));
      setPerView(pv);
    };
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return setPage(0);
      setPage(Math.round((el.scrollLeft / max) * (Math.ceil(count / perView) - 1)));
    };
    measure();
    onScroll();
    const ro = new ResizeObserver(() => { measure(); onScroll(); });
    ro.observe(el);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener('scroll', onScroll); };
  }, [count, perView]);

  const goTo = (i) => {
    const el = track.current;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: pages > 1 ? (max * i) / (pages - 1) : 0, behavior: 'smooth' });
  };

  return (
    <div className={'card-slider ' + className}>
      <div ref={track} className="card-slider-track" role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      {pages > 1 && (
        <div className="card-slider-dots" role="tablist" aria-label={label + ' pages'}>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" role="tab" aria-selected={page === i} aria-label={'Page ' + (i + 1)} onClick={() => goTo(i)} />
          ))}
        </div>
      )}
    </div>
  );
}
