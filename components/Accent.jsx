// A heading whose closing words are set in the italic serif (the devart8.com idea, December 21 2026): `accent` must be the end of `text`,
// otherwise the text is returned as it is.
export default function Accent({ text, accent }) {
  if (!accent || !text.endsWith(accent)) return text;
  return (
    <>
      {text.slice(0, -accent.length)}
      <em className="accent">{accent}</em>
    </>
  );
}
