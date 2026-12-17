// A label that rolls up on hover while a copy of it rolls in from below (the reference's "flip" buttons). The copy is drawn by CSS
// (.flip > span::after, content from data-text with empty alt text), so screen readers read the label once. Styles: globals.css, "Buttons".
export default function Flip({ text, children }) {
  const label = text ?? (typeof children === 'string' ? children : '');
  return (
    <span className="flip">
      <span data-text={label}>{children ?? text}</span>
    </span>
  );
}
