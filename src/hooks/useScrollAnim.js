import { useEffect, useRef } from 'react';

/**
 * useScrollAnim – IntersectionObserver hook that adds `anim-show` class
 * to observed elements when they enter the viewport.
 *
 * Usage:
 *   const ref = useScrollAnim();
 *   <div ref={ref} className="anim-hidden wow-fadeInUp" data-wow-delay="200">...</div>
 */
export default function useScrollAnim(threshold = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const children = el.querySelectorAll('[data-wow-delay]');
    const targets = children.length > 0 ? Array.from(children) : [el];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-wow-delay') || '0';
            setTimeout(() => {
              entry.target.classList.add('anim-show');
              entry.target.classList.remove('anim-hidden');
            }, parseInt(delay, 10));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    targets.forEach((t) => {
      t.classList.add('anim-hidden');
      observer.observe(t);
    });

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
