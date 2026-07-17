import { useEffect, useRef, useState } from 'react';

/**
 * Adds a "visible" flag once the element scrolls into view.
 * Usage: const [ref, visible] = useReveal();
 *        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
 */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}
