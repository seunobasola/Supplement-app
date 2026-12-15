import { useEffect, useRef } from 'react';

/**
 * The page's h1. When a new screen or step appears, focus moves here so
 * keyboard and screen reader users start at the top of the new content.
 */
export default function ScreenHeading({ id, children, focusOnMount, eyebrow }) {
  const ref = useRef(null);

  useEffect(() => {
    if (focusOnMount && ref.current) {
      ref.current.focus({ preventScroll: true });
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    }
  }, [focusOnMount]);

  return (
    <div className="screen-heading">
      {eyebrow && (
        <p className="eyebrow" aria-hidden="true">
          {eyebrow}
        </p>
      )}
      <h1 id={id} ref={ref} tabIndex={-1}>
        {children}
      </h1>
    </div>
  );
}
