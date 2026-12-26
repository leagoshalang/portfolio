import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useMotion.js';

export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return undefined;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    let frame = 0;
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setVisible(true);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
    const checkBounds = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight - 40 && rect.bottom > 0) show();
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        checkBounds();
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) show();
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    checkBounds();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      done = true;
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={delay && !reducedMotion ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
