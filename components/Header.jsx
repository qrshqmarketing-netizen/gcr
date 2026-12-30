'use client';

import Anchor from '@/components/Anchor';
import { useEffect, useRef, useState } from 'react';
import Image from '@/components/Img';
import { BUSINESS, ESTIMATE, HERO, HEADER_MENU as MENU } from '@/data/site';
import { Logo, Plus } from './icons';
import Flip from './Flip';

// Neutral red/green leave the view unchanged. The curved edges pull the
// backdrop inward, with a shallow wave along the polished lower rim.
const lensMap = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="800" height="64">
    <defs>
      <linearGradient id="depth" x2="0" y2="1">
        <stop stop-color="#80ff00"/>
        <stop offset=".06" stop-color="#80c600"/>
        <stop offset=".21" stop-color="#808b00"/>
        <stop offset=".55" stop-color="#808000"/>
        <stop offset=".75" stop-color="#807500"/>
        <stop offset=".94" stop-color="#803900"/>
        <stop offset="1" stop-color="#800000"/>
      </linearGradient>
      <linearGradient id="sides">
        <stop stop-color="#ff8000"/>
        <stop offset=".035" stop-color="#808000" stop-opacity="0"/>
        <stop offset=".965" stop-color="#808000" stop-opacity="0"/>
        <stop offset="1" stop-color="#008000"/>
      </linearGradient>
    </defs>
    <rect width="800" height="64" fill="url(#depth)"/>
    <path d="M0 48 Q100 39 200 49 T400 49 T600 49 T800 49 V64 H0Z" fill="#800000" opacity=".13"/>
    <rect width="800" height="64" fill="url(#sides)"/>
  </svg>`);

// The site's navigation (December 2026 design, after the reference the owner chose): a slim bar over the top of every page with the logo at
// the left and, at the right, the phone number, the free consultation button and a "Menu" pill. The bar is see-through over the photo heroes and
// turns into a refractive glass bar once the page scrolls. "Menu" opens a full-screen panel: a photo at the left (from 1200px) and the menu groups
// (data/site.js, MENU) as large links at the right, each group folding open to its pages, with the contact lines at the bottom.
// Escape, the close button or a link closes it; while it is open the page behind doesn't scroll and focus stays inside it.
// "path" is the current page (passed in, so pages stay fully static) and marks its group and link.
export default function Header({ path = '/' }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [over, setOver] = useState(false); // the bar is still over the hero: its glass is clear, so its words are white there and dark after it
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const hero = document.querySelector('main :is(.hero, .sub-hero)');
    const onScroll = () => { setScrolled(window.scrollY > 40); setOver(!!hero && hero.getBoundingClientRect().bottom > 36); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    root.classList.add('menu-open');
    const panel = panelRef.current;
    panel?.querySelector('a, button, summary')?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const f = [...panel.querySelectorAll('a[href], button, summary')].filter((el) => el.offsetParent);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      root.classList.remove('menu-open');
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isCurrent = (item) => (item.items ? item.items.some((i) => i.href === path) : item.href === path);
  const ext = (i) => (i.external ? { target: '_blank', rel: 'noopener' } : {});
  const close = () => setOpen(false);

  return (
    <header className={'header' + (scrolled ? ' is-scrolled' : '') + (over ? ' is-over' : '') + (open ? ' is-open' : '')}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id="nav-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage href={lensMap} width="100%" height="100%" preserveAspectRatio="none" result="lens" />
            <feDisplacementMap in="SourceGraphic" in2="lens" scale="38" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div className="header-bar">
        <Anchor className="header-logo" href="/" aria-label={`${BUSINESS.name}, home`}>
          <Logo />
        </Anchor>
        <nav className="header-links" aria-label="Services and company">
          {MENU.map((item) => item.items ? (
            <details className="header-other" key={item.label}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  e.currentTarget.open = false;
                  e.currentTarget.querySelector('summary').focus();
                }
              }}>
              <summary><Flip text={item.label} /></summary>
              <div>
                {item.items.map(({ href, label }) => (
                  <Anchor key={href} href={href} aria-current={path === href ? 'page' : undefined}><Flip text={label} /></Anchor>
                ))}
              </div>
            </details>
          ) : (
            <Anchor key={item.href} href={item.href} aria-current={path === item.href ? 'page' : undefined}><Flip text={item.label} /></Anchor>
          ))}
        </nav>
        <div className="header-actions">
          <Anchor className="header-phone" href={BUSINESS.tel}>
            <Flip text={BUSINESS.phone} />
          </Anchor>
          <Anchor className="header-cta" href={ESTIMATE.href}>
            <Flip text={ESTIMATE.label} />
          </Anchor>
          <button ref={toggleRef} className="header-toggle" type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
            <Flip text="Menu" />
            <i aria-hidden="true">
              <span />
              <span />
            </i>
          </button>
        </div>
      </div>

      <div className="menu" id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu" hidden={!open} ref={panelRef}>
        <div className="menu-media" aria-hidden="true">
          <Image src={HERO.image} alt={HERO.imageAlt} fill sizes="50vw" quality={75} />
          <p>{BUSINESS.legalName}</p>
        </div>
        <div className="menu-body">
          <div className="menu-top">
            <Anchor href="/" aria-label={`${BUSINESS.name}, home`} onClick={close}>
              <Logo />
            </Anchor>
            <button className="menu-close" type="button" onClick={() => { close(); toggleRef.current?.focus(); }}>
              <Flip text="Close" />
              <Plus />
            </button>
          </div>
          <nav className="menu-nav" aria-label="Main">
            {MENU.map((g, i) =>
              g.items ? (
                <details key={g.label} open={isCurrent(g) || undefined} style={{ '--i': i }}>
                  <summary className={isCurrent(g) ? 'current' : ''}>
                    <Flip text={g.label} />
                    <Plus />
                  </summary>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it.href}>
                        <Anchor href={it.href} aria-current={it.href === path ? 'page' : undefined} onClick={close} {...ext(it)}>
                          <Flip text={it.label} />
                        </Anchor>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Anchor key={g.label} className={'menu-link' + (isCurrent(g) ? ' current' : '')} href={g.href} aria-current={g.href === path ? 'page' : undefined} onClick={close} style={{ '--i': i }}>
                  <Flip text={g.label} />
                </Anchor>
              ),
            )}
          </nav>
          <div className="menu-bottom">
            <Anchor className="btn btn-light" href={ESTIMATE.href} onClick={close}>
              <Flip text="Free Consultation" />
            </Anchor>
            <Anchor className="menu-phone" href={BUSINESS.tel}>
              <Flip text={BUSINESS.phone} />
            </Anchor>
            <p>Licensed, bonded and insured · CSLB #{BUSINESS.license}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
