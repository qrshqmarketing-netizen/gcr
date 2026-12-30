'use client';

import { RawImg } from '@/components/Img';
import { useState } from 'react';
import { ADU } from '@/data/adu';
import InView from './InView';

// A garage whose door follows a slider; behind it, the small home it could become. The door rises partway by itself the first time it is
// seen. Two pictures from the same spot (door shut, door open): the door is the shut picture, cropped to the opening and sliding up inside it,
// and the light from the room fades in on the driveway as it rises. Pictures: scripts/adu-garage-conversions/.
const pic = (id) => ({ src: `/images/adu-garage-conversions/garage-${id}.webp`, srcSet: `/images/adu-garage-conversions/garage-${id}-s.webp 640w, /images/adu-garage-conversions/garage-${id}.webp 1200w`, sizes: '(min-width: 1320px) 620px, (min-width: 810px) 46vw, 100vw', alt: id === 'open' ? 'The garage with its door up, turned into a finished home inside' : 'The garage with its door shut', loading: 'lazy', decoding: 'async' });

export default function GarageDoor() {
  const [open, setOpen] = useState(62);
  const [held, setHeld] = useState(false);
  return (
    <InView as="figure" className={held ? 'garage held' : 'garage'} amount={0.5} style={{ '--open': open / 100 }}>
      <div className="ag-garage-pic" aria-hidden="true">
        <RawImg {...pic('closed')} />
        <RawImg className="ag-lit" {...pic('open')} />
        <div className="ag-opening">
          <RawImg {...pic('open')} />
          <div className="ag-door"><div><RawImg {...pic('closed')} /></div></div>
        </div>
      </div>
      <label>
        <span>{ADU.garage.slider}</span>
        <input type="range" min="0" max="100" value={open} onChange={(e) => { setHeld(true); setOpen(Number(e.target.value)); }} aria-valuetext={`${open}% open`} style={{ '--v': `${open}%` }} />
      </label>
      <figcaption>{ADU.garage.caption}</figcaption>
    </InView>
  );
}
