import { useState } from 'react';

// The class names for the hero slides' left-to-right wipe (owner, December 24 2026): the new photo wipes in with a soft edge over the one it replaces,
// which stays underneath until it is covered. The first photo is simply there. Styles: "Hero wipe" at the end of app/globals.css.
export default function useSlideWipe(active) {
  const [seen, setSeen] = useState({ now: active, was: null });
  if (seen.now !== active) setSeen({ now: active, was: seen.now });
  const was = seen.now === active ? seen.was : seen.now;
  return (i) => (i === active ? ` on${was === null ? '' : ' wipe'}` : i === was ? ' was' : '');
}
