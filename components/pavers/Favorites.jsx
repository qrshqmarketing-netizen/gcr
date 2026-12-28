'use client';

import { useState } from 'react';
import { PAVERS } from '@/data/pavers';
import PaverScene, { Pause } from './Scene';

// The five Angelus stones, each modelled on its own turntable
export default function Favorites() {
  const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  return (
    <div className="pv3-five">
      <ul>
        {PAVERS.stones.items.map((s, i) => (
          <li key={s.name}><PaverScene name="stones" pic={`stones-${i}`} state={i} held={held} onLive={setMoving} /><h3>{s.name}</h3><p>{s.text}</p></li>
        ))}
      </ul>
      {moving ? <Pause held={held} what="the stones" onClick={() => setHeld(!held)} /> : null}
    </div>
  );
}
