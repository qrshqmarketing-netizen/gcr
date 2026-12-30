import NextImage from 'next/image';

// Every picture on the site: next/image (Img) or a plain <img> (RawImg) whose title="" is its description, unless it brings its own
export default function Img({ title, ...props }) {
  return <NextImage title={title ?? (props.alt || undefined)} {...props} />;
}
export function RawImg({ title, ...props }) {
  return <img title={title ?? (props.alt || undefined)} {...props} />;
}
