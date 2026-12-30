import { linkTitle } from '@/data/keywords';

// Every link on the site: an <a> whose title="" says where it goes (data/keywords.js), unless it brings its own
export default function Anchor({ title, ...props }) {
  return <a title={title ?? linkTitle(props.href)} {...props} />;
}
