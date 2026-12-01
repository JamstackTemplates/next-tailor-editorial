import type { CSSProperties, ReactNode } from 'react';
import { SiteLink } from '../site-link';

interface GarmentRailProps {
  children: ReactNode;
  className?: string;
}

/**
 * Full-width brass garment rail holding string-hung swing tags.
 * Scrolls horizontally with native scroll-snap on small screens (no carousel JS).
 */
export function GarmentRail({ children, className = '' }: GarmentRailProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Horizontal brass rail with end brackets */}
      <div className="pointer-events-none relative mx-auto h-4 w-full" aria-hidden="true">
        <div className="absolute inset-x-0 top-1.5 h-2 rounded-full border border-ink/40 bg-brass/80 shadow-xs" />
        <span className="absolute top-0 left-0 h-4 w-2.5 rounded-xs border border-ink/50 bg-brass" />
        <span className="absolute top-0 right-0 h-4 w-2.5 rounded-xs border border-ink/50 bg-brass" />
      </div>

      {/* Scroll-snap row of hanging swing tags */}
      <div className="-mt-1.5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pt-1 pb-6 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible">
        {children}
      </div>
    </div>
  );
}

interface SwingTagProps {
  href: string;
  name: string;
  price: string;
  turnaround: string;
  /** Subtle varied string drop & rotation angle for editorial rhythm. */
  index: number;
}

const STRING_HEIGHTS = ['h-8', 'h-12', 'h-7', 'h-11', 'h-9', 'h-12'];
const TAG_TILTS = ['-1.4deg', '1.1deg', '-0.8deg', '1.3deg', '-1.1deg', '0.9deg'];

/**
 * Blank card swing tag with punched brass eyelet hung by string from the rail.
 * All copy is live HTML.
 */
export function SwingTag({ href, name, price, turnaround, index }: SwingTagProps) {
  const stringClass = STRING_HEIGHTS[index % STRING_HEIGHTS.length];
  const tilt = TAG_TILTS[index % TAG_TILTS.length];
  const style = { '--tag-tilt': tilt } as CSSProperties;

  return (
    <div className="swing-tag-item flex w-[13.5rem] shrink-0 snap-start flex-col items-center lg:w-auto" style={style}>
      {/* Hanging loop & string */}
      <span className={`block w-px bg-ink/55 ${stringClass}`} aria-hidden="true" />

      {/* Swing tag card */}
      <SiteLink
        href={href}
        className="tissue-sheet group relative flex w-full flex-col justify-between px-4 pt-7 pb-5 text-ink no-underline transition-colors hover:border-primary focus-visible:border-primary"
      >
        {/* Punched brass eyelet */}
        <span
          className="absolute top-2.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-brass bg-paper"
          aria-hidden="true"
        />
        {/* Generic ticket notch line */}
        <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          No. {String(index + 1).padStart(2, '0')}
        </span>

        <span className="mt-3 block font-display text-lg leading-snug text-ink group-hover:text-primary">
          {name}
        </span>

        <span className="mt-5 block border-t border-dashed border-line pt-3">
          <span className="block font-mono text-xl tracking-tight text-ink">{price}</span>
          <span className="mt-1 block font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            {turnaround}
          </span>
        </span>
      </SiteLink>
    </div>
  );
}
