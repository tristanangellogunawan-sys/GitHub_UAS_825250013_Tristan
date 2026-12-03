import React, { useEffect, useRef, useState } from 'react';

export default function TombolNaik() {
  const [visible, setVisible] = useState(false);
  const delayTimer = useRef(null);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 260);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      if (delayTimer.current) window.clearTimeout(delayTimer.current);
    };
  }, []);

  const scrollToTop = () => {
    if (delayTimer.current) window.clearTimeout(delayTimer.current);
    // Brief pause before the smooth upward movement, matching the requested interaction.
    delayTimer.current = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      delayTimer.current = null;
    }, 350);
  };

  return (
    <button
      type="button"
      className={`tripzap-floating-button tripzap-scroll-top ${visible ? 'is-visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
      </svg>
    </button>
  );
}
