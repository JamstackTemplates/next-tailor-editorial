'use client';

import { useEffect, useState } from 'react';
import type { AlterationCategory } from '../content/alterations';

interface CategoryJumpStripProps {
  categories: readonly AlterationCategory[];
}

/**
 * Sticky category jump strip styled as tape segments.
 * Plain anchor links work without JavaScript; active category highlights on scroll when JS runs.
 */
export function CategoryJumpStrip({ categories }: CategoryJumpStripProps) {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? '');

  useEffect(() => {
    const sections = categories
      .map((cat) => document.getElementById(cat.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0 },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [categories]);

  return (
    <nav
      aria-label="Alteration categories"
      className="no-print sticky top-[5.4rem] z-30 border-b border-line bg-paper/95 py-3 backdrop-blur-xs"
    >
      <div className="wrap flex gap-2 overflow-x-auto pb-0.5">
        {categories.map((cat, idx) => {
          const isActive = activeId === cat.id;
          return (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              onClick={() => setActiveId(cat.id)}
              className={`inline-flex shrink-0 items-center gap-2 border px-3.5 py-2 font-mono text-xs tracking-[0.12em] uppercase no-underline transition-colors ${
                isActive
                  ? 'border-tape-ink/70 bg-tape text-tape-ink'
                  : 'border-line bg-tissue text-ink hover:border-primary hover:text-primary'
              }`}
            >
              <span className="opacity-65">0{idx + 1}</span>
              <span>{cat.name}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
