'use client';

import { useEffect, useRef } from 'react';

// Sets data-in on its element the first time it scrolls into view, so a CSS animation can start then (Exterior Painting page).
export default function InView({ as: Tag = 'div', amount = 0.3, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.in = ''; io.disconnect(); } }, { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);
  return <Tag ref={ref} {...rest} />;
}
