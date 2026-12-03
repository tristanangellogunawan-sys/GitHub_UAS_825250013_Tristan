import React, { useEffect, useRef } from 'react';

// Cursor ring and dot follow the live pointer. It is disabled on touch devices.
export default function KursorSitus() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return undefined;

    let frame = 0;
    let x = -100;
    let y = -100;

    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const position = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        ring.style.transform = position;
        dot.style.transform = position;
        frame = 0;
      });
      ring.classList.remove('is-hidden');
      dot.classList.remove('is-hidden');
    };

    const pointerOver = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest('a, button, input, textarea, select, [role="button"], .swiper-button-next, .swiper-button-prev, .slick-arrow, .brand-item, .icons');
      ring.classList.toggle('is-hovering', Boolean(interactive));
      dot.classList.toggle('is-hovering', Boolean(interactive));
    };

    const pointerLeave = () => {
      ring.classList.add('is-hidden');
      dot.classList.add('is-hidden');
      ring.classList.remove('is-hovering');
      dot.classList.remove('is-hovering');
    };

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', pointerOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', pointerLeave);
    document.documentElement.addEventListener('pointerenter', move);
    window.addEventListener('blur', pointerLeave);

    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', pointerOver);
      document.documentElement.removeEventListener('pointerleave', pointerLeave);
      document.documentElement.removeEventListener('pointerenter', move);
      window.removeEventListener('blur', pointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="tripzap-cursor-layer" aria-hidden="true">
      <span ref={ringRef} className="tripzap-cursor-ring is-hidden" />
      <span ref={dotRef} className="tripzap-cursor-dot is-hidden" />
    </div>
  );
}
