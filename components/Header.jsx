'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { BUSINESS, ESTIMATE, HERO, HEADER_MENU as MENU } from '@/data/site';
import { Logo, Plus } from './icons';
import Flip from './Flip';

// The site's navigation (December 2026 design, after the reference the owner chose): a slim bar over the top of every page with the logo at
// the left and, at the right, the phone number, the free estimate button and a "Menu" pill. The bar is see-through over the photo heroes and
// turns into a frosted dark bar once the page scrolls. "Menu" opens a full-screen panel: a photo at the left (from 1200px) and the menu groups
// (data/site.js, MENU) as large links at the right, each group folding open to its pages, with the contact lines at the bottom.
// Escape, the close button or a link closes it; while it is open the page behind doesn't scroll and focus stays inside it.
// "path" is the current page (passed in, so pages stay fully static) and marks its group and link.
export default function Header({ path = '/' }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
    <header className={'header' + (scrolled ? ' is-scrolled' : '') + (open ? ' is-open' : '')}>
      <div className="header-bar">
        <a className="header-logo" href="/" aria-label={`${BUSINESS.name}, home`}>
          <Logo />
        </a>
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
              <summary>{item.label}</summary>
              <div>
                {item.items.map(({ href, label }) => (
                  <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>
                ))}
              </div>
            </details>
          ) : (
            <a key={item.href} href={item.href} aria-current={path === item.href ? 'page' : undefined}>{item.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={BUSINESS.tel}>
            {BUSINESS.phone}
          </a>
          <a className="header-cta" href={ESTIMATE.href}>
            <Flip text={ESTIMATE.label} />
          </a>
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
          <Image src={HERO.image} alt="" fill sizes="50vw" quality={75} />
          <p>{BUSINESS.legalName}</p>
        </div>
        <div className="menu-body">
          <div className="menu-top">
            <a href="/" aria-label={`${BUSINESS.name}, home`} onClick={close}>
              <Logo />
            </a>
            <button className="menu-close" type="button" onClick={() => { close(); toggleRef.current?.focus(); }}>
              Close
              <Plus />
            </button>
          </div>
          <nav className="menu-nav" aria-label="Main">
            {MENU.map((g, i) =>
              g.items ? (
                <details key={g.label} open={isCurrent(g) || undefined} style={{ '--i': i }}>
                  <summary className={isCurrent(g) ? 'current' : ''}>
                    {g.label}
                    <Plus />
                  </summary>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it.href}>
                        <a href={it.href} aria-current={it.href === path ? 'page' : undefined} onClick={close} {...ext(it)}>
                          {it.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <a key={g.label} className={'menu-link' + (isCurrent(g) ? ' current' : '')} href={g.href} aria-current={g.href === path ? 'page' : undefined} onClick={close} style={{ '--i': i }}>
                  {g.label}
                </a>
              ),
            )}
          </nav>
          <div className="menu-bottom">
            <a className="btn btn-light" href={ESTIMATE.href} onClick={close}>
              <Flip text="Get a free estimate" />
            </a>
            <a className="menu-phone" href={BUSINESS.tel}>
              {BUSINESS.phone}
            </a>
            <p>Licensed, bonded and insured · CSLB #{BUSINESS.license}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
