'use client';
import { Children, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// A grid that becomes a swipeable row on phones (see .swipe-row in globals.css).
// The arrow buttons give a tap and keyboard alternative to swiping.
export function SwipeRow({ className, label, itemLabel, rowRef, children }: {
  className: string;
  label: string;
  itemLabel: string;
  rowRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
}) {
  const row = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState(0);
  const [scrollable, setScrollable] = useState(false);
  const count = Children.count(children);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const items = el.children;
      const canScroll = el.scrollWidth > el.clientWidth + 2;
      setScrollable(canScroll);
      if (!canScroll || items.length < 2) { setIndex(0); return; }
      const step = items[1].getBoundingClientRect().left - items[0].getBoundingClientRect().left;
      const end = el.scrollWidth - el.clientWidth - 2;
      setIndex(el.scrollLeft >= end ? items.length - 1 : Math.round(el.scrollLeft / step));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    el.addEventListener('scroll', schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(el);
    measure();
    return () => { cancelAnimationFrame(frame); el.removeEventListener('scroll', schedule); resize.disconnect(); };
  }, []);

  const go = (to: number) => {
    const el = row.current;
    if (!el) return;
    const items = el.children;
    const target = items[Math.max(0, Math.min(items.length - 1, to))];
    const left = target.getBoundingClientRect().left - items[0].getBoundingClientRect().left;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
  };

  return <>
    <section
      className={`${className} swipe-row`}
      ref={node => { row.current = node; if (rowRef) rowRef.current = node; }}
      aria-label={label}
      // A row that scrolls sideways must take keyboard focus so arrow keys can scroll it.
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={scrollable ? 0 : undefined}
    >
      {children}
    </section>
    <div className="swipe-controls">
      <button type="button" className="swipe-button" aria-label={`Previous ${itemLabel}`} disabled={index === 0} onClick={() => go(index - 1)}>
        <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <span className="swipe-count" aria-hidden="true"><b>{index + 1}</b> / {count}</span>
      <button type="button" className="swipe-button" aria-label={`Next ${itemLabel}`} disabled={index >= count - 1} onClick={() => go(index + 1)}>
        <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  </>;
}
