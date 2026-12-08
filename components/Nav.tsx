'use client';

import { useEffect, useState } from 'react';
import { NAV_LINKS, SITE } from '@/lib/content';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur transition-colors ${
        scrolled ? 'border-line bg-base/85' : 'border-transparent bg-base/40'
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between gap-6">
        <a href="#top" className="font-mono text-sm lowercase tracking-[0.18em] text-ink">
          <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 bg-cyan align-middle" />
          {SITE.mark}
        </a>

        <ul className="flex items-center gap-4 overflow-x-auto whitespace-nowrap text-[12px] sm:gap-7 sm:text-[13px]">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono uppercase tracking-[0.14em] text-muted transition hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
