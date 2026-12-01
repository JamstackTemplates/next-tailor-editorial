'use client';

import { useEffect, useState } from 'react';
import { DarkModeToggle } from 'jamstacks';
import { site } from '../lib/site';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-xs">
      <div className="wrap flex min-h-20 items-center justify-between gap-3 py-3">
        <SiteLink
          href="/"
          className="min-w-0 max-w-[14rem] text-lg leading-tight text-ink no-underline hover:text-primary hover:no-underline sm:max-w-[22rem] sm:text-xl"
        >
          <Wordmark name={site.name} className="block break-words" />
        </SiteLink>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          <SiteLink
            href="/alterations/"
            markCurrent="page"
            className="font-mono text-xs tracking-[0.16em] text-ink uppercase hover:text-primary"
          >
            Alterations
          </SiteLink>
          <SiteLink
            href="/fittings/"
            markCurrent="page"
            className="font-mono text-xs tracking-[0.16em] text-ink uppercase hover:text-primary"
          >
            Fittings
          </SiteLink>
          <SiteLink
            href="/contact/"
            markCurrent="page"
            className="font-mono text-xs tracking-[0.16em] text-ink uppercase hover:text-primary"
          >
            Contact
          </SiteLink>
          <SiteLink href="/contact/" className="button min-h-10 px-4 py-2 text-xs">
            Enquire
          </SiteLink>
          <DarkModeToggle />
        </nav>

        {/* Mobile controls */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <DarkModeToggle />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-tissue-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex min-h-10 items-center justify-center border border-line bg-tissue px-3 font-mono text-xs tracking-[0.14em] text-ink uppercase"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Thin tape-measure border along the bottom of the header */}
      <div className="tape-hairline" aria-hidden="true" />

      {/* Mobile tissue-sheet menu */}
      {menuOpen ? (
        <div
          id="mobile-tissue-menu"
          className="tissue-sheet border-x-0 border-t-0 md:hidden"
        >
          <nav aria-label="Mobile" className="wrap flex flex-col gap-1 py-5">
            <SiteLink
              href="/alterations/"
              markCurrent="page"
              onClick={() => setMenuOpen(false)}
              className="border-b border-dashed border-line py-3 font-mono text-sm tracking-[0.16em] text-ink uppercase"
            >
              Alterations
            </SiteLink>
            <SiteLink
              href="/fittings/"
              markCurrent="page"
              onClick={() => setMenuOpen(false)}
              className="border-b border-dashed border-line py-3 font-mono text-sm tracking-[0.16em] text-ink uppercase"
            >
              Fittings
            </SiteLink>
            <SiteLink
              href="/contact/"
              markCurrent="page"
              onClick={() => setMenuOpen(false)}
              className="border-b border-dashed border-line py-3 font-mono text-sm tracking-[0.16em] text-ink uppercase"
            >
              Contact
            </SiteLink>
            <div className="pt-4">
              <SiteLink
                href="/contact/"
                onClick={() => setMenuOpen(false)}
                className="button w-full"
              >
                Enquire
              </SiteLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
