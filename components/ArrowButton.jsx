import Anchor from '@/components/Anchor';
import { ArrowRight } from './icons';
import Flip from './Flip';

// The pill button (December 2026 design): the label rolls up and a copy of it rolls in on hover (.flip in globals.css), with a small
// square arrow at the right that slides along. tone: 'dark' (ink, on light sections), 'light' (white, on photos and dark panels), 'gold'.
export default function ArrowButton({ href, children, tone = 'dark' }) {
  const text = typeof children === 'string' ? children : undefined;
  return (
    <Anchor className={`btn btn-${tone}`} href={href}>
      <Flip text={text}>{children}</Flip>
      <i aria-hidden="true">
        <ArrowRight />
      </i>
    </Anchor>
  );
}

// The large text link with a small arrow box ("View all …" beside section headings): the arrow slides 16px on hover
export function ArrowLink({ href, children, light = false }) {
  return (
    <Anchor className={'arrow-link' + (light ? ' light' : '')} href={href}>
      <Flip text={typeof children === 'string' ? children : undefined}>{children}</Flip>
      <i aria-hidden="true">
        <ArrowRight />
      </i>
    </Anchor>
  );
}
