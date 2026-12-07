import { useEffect, useState } from 'react';

/** True once the element has scrolled into view (stays true). */
export function useInView(ref, { threshold = 0.12, once = true } = {}) {
  // Without IntersectionObserver (very old browsers) everything is simply shown.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, once]);

  return inView;
}

/**
 * Writes pointer-driven CSS variables on the element, without re-rendering:
 *  --mx / --my : pointer position over the block, from -1 to 1 (0 when away)
 *  --cx / --cy / --cv : cursor position inside the block and whether it is inside
 */
export function usePointerVars(ref, { cursor = false } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return undefined;
    const hover = window.matchMedia && window.matchMedia('(hover: hover)');
    if (!hover || !hover.matches) return undefined;

    let raf = 0;
    let last = null;
    const apply = () => {
      raf = 0;
      if (!last) return;
      const b = el.getBoundingClientRect();
      const near = last.clientY > b.top - 80 && last.clientY < b.bottom + 80;
      el.style.setProperty('--mx', near ? (((last.clientX - b.left) / b.width) * 2 - 1).toFixed(3) : '0');
      el.style.setProperty('--my', near ? (((last.clientY - b.top) / b.height) * 2 - 1).toFixed(3) : '0');
      if (cursor) {
        const x = last.clientX - b.left;
        const y = last.clientY - b.top;
        const inside = x >= 0 && y >= 0 && x <= b.width && y <= b.height;
        el.style.setProperty('--cv', inside ? '1' : '0');
        if (inside) {
          el.style.setProperty('--cx', `${x.toFixed(1)}px`);
          el.style.setProperty('--cy', `${y.toFixed(1)}px`);
        }
      }
    };
    const onMove = (e) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, cursor]);
}

/** Writes --sp: the element's distance from the viewport centre (about -1 … 1), for parallax. */
export function useParallax(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const b = el.getBoundingClientRect();
      if (b.bottom < 0 || b.top > window.innerHeight) return;
      const sp = (b.top + b.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.setProperty('--sp', sp.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}

/** Writes --k = element width / base, so a fixed-size mock-up can be scaled to fit. */
export function useFitScale(ref, base = 900) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(([entry]) => {
      el.style.setProperty('--k', (entry.contentRect.width / base).toFixed(4));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, base]);
}

/** Writes --pg (0 … 1): how far the page has been scrolled. */
export function useScrollProgress(ref) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const pg = Math.min(1, window.scrollY / Math.max(1, h.scrollHeight - window.innerHeight));
      if (ref.current) ref.current.style.setProperty('--pg', pg.toFixed(4));
      setScrolled(window.scrollY > 12);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);

  return scrolled;
}
