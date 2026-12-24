'use client';

import { useEffect, useRef, useState } from 'react';

// One picture that dissolves into the next when `src` changes, once the new one has loaded (the Patio Covers page). `small` is the width of
// its "-s" file for phones, if it has one. Anything inside is drawn on top.
export default function FadePic({ src, width, small, sizes, className = '', children, ...rest }) {
  const pic = (s) => ({ src: s, ...(small ? { srcSet: `${s.replace('.webp', '-s.webp')} ${small}w, ${s} ${width}w`, sizes } : {}) });
  const [shown, setShown] = useState([src]); // the picture on top is the last one
  const want = useRef(src);
  useEffect(() => {
    want.current = src;
    Object.assign(new window.Image(), pic(src)).decode().catch(() => {}).then(() => {
      if (want.current === src) setShown((s) => (s.at(-1) === src ? s : [s.at(-1), src]));
    });
  }, [src]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={`pc-fade ${className}`} {...rest}>
      {shown.map((s, i) => <img key={s} {...pic(s)} alt="" loading="lazy" decoding="async" className={i ? 'pc-next' : undefined} />)}
      {children}
    </div>
  );
}
