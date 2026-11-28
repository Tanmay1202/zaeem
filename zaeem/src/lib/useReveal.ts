import { useEffect, useRef, useState } from 'react';

const pendingCallbacks = new Map<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;
let scrollHooked = false;

function checkVisible() {
  const limit = (window.innerHeight || 844) * 1.15;
  for (const [el, cb] of pendingCallbacks.entries()) {
    const rect = el.getBoundingClientRect();
    if (rect.top <= limit) {
      pendingCallbacks.delete(el);
      sharedObserver?.unobserve(el);
      cb();
    }
  }
}

function registerReveal(el: Element, cb: () => void) {
  pendingCallbacks.set(el, cb);
  if (!sharedObserver && typeof IntersectionObserver !== 'undefined') {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 844) * 1.15) {
            const fn = pendingCallbacks.get(entry.target);
            if (fn) {
              pendingCallbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
              fn();
            }
          }
        }
      },
      { rootMargin: '80px 0px', threshold: 0.01 }
    );
  }
  sharedObserver?.observe(el);
  if (!scrollHooked && typeof window !== 'undefined') {
    window.addEventListener('scroll', checkVisible, { passive: true });
    scrollHooked = true;
  }
}

/**
 * Lightweight IntersectionObserver + scroll-safe reveal hook.
 * Immediately reveals elements in/above the viewport so jumped-past or
 * fast-scrolled sections never remain stuck hidden.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(initiallyVisible = false) {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(() => {
    if (initiallyVisible) return true;
    if (typeof window === 'undefined') return true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (revealed) return;
    const el = ref.current;
    if (!el) return;
    registerReveal(el, () => setRevealed(true));
    return () => {
      pendingCallbacks.delete(el);
      sharedObserver?.unobserve(el);
    };
  }, [revealed]);

  return {
    ref,
    revealClass: revealed ? 'reveal-up is-revealed' : 'reveal-up',
  };
}
