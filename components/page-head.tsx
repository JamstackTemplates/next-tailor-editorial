import type { ReactNode } from 'react';
import type { PatternMotif } from '../content/alterations';
import { ChalkMarks } from './art/backdrops';
import { PatternPiece } from './art/pattern-piece';

interface PageHeadProps {
  /** Running mono folio line, e.g. "Alterations — guide prices". */
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  /** Pattern-piece artwork bleeding off the right edge of the tissue sheet. */
  motif?: PatternMotif;
}

/**
 * Editorial inner-page header set on a tissue sheet with a running mono folio line,
 * chalk fitting marks, a large pattern-piece motif bleeding off the right edge and
 * a bottom hem cut with pinking shears.
 */
export function PageHead({ eyebrow, title, children, id, motif }: PageHeadProps) {
  return (
    <header className="edge-pinked relative overflow-hidden bg-tissue">
      <ChalkMarks className="right-[16%] bottom-2 hidden w-[19rem] text-chalk opacity-25 lg:block" />

      {motif ? (
        <div
          className="no-print pointer-events-none absolute -top-6 -right-12 text-ink/25 sm:-right-8 md:right-4"
          aria-hidden="true"
        >
          <PatternPiece motif={motif} className="h-52 w-52 sm:h-64 sm:w-64 md:h-72 md:w-72" />
        </div>
      ) : null}

      <div className="wrap relative z-10 pt-[clamp(2.5rem,5.5vw,4.25rem)] pb-[clamp(2.75rem,5vw,4.25rem)]">
        <p className="folio flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
        <h1
          id={id}
          className="mt-4 max-w-[16ch] font-display text-[clamp(2.35rem,5.4vw,4.25rem)] leading-[1.06] text-ink"
        >
          {title}
        </h1>
        {children ? (
          <div className="mt-5 max-w-[38rem] text-[clamp(1.05rem,1.5vw,1.2rem)] text-muted">
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}
