import { useEffect, useRef, type ReactNode } from 'react';

interface TrackedFrame {
  container: HTMLDivElement;
  inner: HTMLDivElement;
  visible: boolean;
}

const activeFrames = new Set<TrackedFrame>();
let io: IntersectionObserver | null = null;
let scrollAttached = false;
let rafId = 0;

function tickParallax() {
  rafId = 0;
  if (window.scrollY <= 0) return;
  const vh = window.innerHeight || 800;
  for (const frame of activeFrames) {
    if (!frame.visible) continue;
    const rect = frame.container.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
    const shiftPct = (progress - 0.5) * 8; // -4% to +4% (<= 8% total)
    frame.inner.style.transform = `scale(1.08) translate3d(0, ${shiftPct.toFixed(2)}%, 0)`;
  }
}

function scheduleTick() {
  if (rafId !== 0) return;
  rafId = requestAnimationFrame(tickParallax);
}

function ensureCoordinator() {
  if (io || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
  io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        for (const frame of activeFrames) {
          if (frame.container === entry.target) {
            frame.visible = entry.isIntersecting;
            frame.inner.style.willChange = frame.visible && window.scrollY > 0 ? 'transform' : 'auto';
          }
        }
      }
      if (window.scrollY > 0) scheduleTick();
    },
    { rootMargin: '80px 0px' }
  );
  if (!scrollAttached) {
    window.addEventListener('scroll', scheduleTick, { passive: true });
    scrollAttached = true;
  }
}

/**
 * Lightweight shared scroll parallax (<= 8% total vertical shift: -4% to +4%).
 * Uses one shared IntersectionObserver and passive scroll coordinator across all frames.
 */
export function ParallaxFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    ensureCoordinator();
    const entry: TrackedFrame = { container, inner, visible: false };
    activeFrames.add(entry);
    io?.observe(container);

    return () => {
      io?.unobserve(container);
      activeFrames.delete(entry);
    };
  }, []);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
