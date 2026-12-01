import type { OpeningHours } from '../lib/hours';
import { SpoolIcon } from './art/icons';
import { OpenBadge } from './open-badge';

interface HoursLedgerProps {
  hours: readonly OpeningHours[];
  note?: string;
  inverted?: boolean;
  showIcons?: boolean;
  className?: string;
}

/**
 * Opening-hours ledger table with optional open-now chip.
 * Renders nothing when hours are empty.
 */
export function HoursLedger({
  hours,
  note,
  inverted = false,
  showIcons = false,
  className = '',
}: HoursLedgerProps) {
  if (hours.length === 0) return null;

  const borderColor = inverted ? 'border-bag-line' : 'border-line';
  const mutedColor = inverted ? 'text-bag-muted' : 'text-muted';
  const textColor = inverted ? 'text-bag-ink' : 'text-ink';

  return (
    <div className={className}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className={`font-mono text-xs tracking-[0.14em] uppercase ${mutedColor}`}>
          Workroom hours
        </span>
        <OpenBadge hours={hours} inverted={inverted} />
      </div>

      <dl className={`divide-y divide-dashed ${borderColor} border-y ${borderColor}`}>
        {hours.map((entry) => (
          <div key={entry.day} className="flex items-baseline justify-between gap-4 py-2 text-sm">
            <dt className={`flex items-center gap-2 font-serif ${textColor}`}>
              {showIcons ? <SpoolIcon className="h-3.5 w-3.5 shrink-0 text-brass" /> : null}
              <span>{entry.day}</span>
            </dt>
            <dd className={`text-right font-mono text-xs tracking-wide ${entry.opens ? textColor : mutedColor}`}>
              {entry.opens && entry.closes ? (
                <>
                  <span>
                    {entry.opens}–{entry.closes}
                  </span>
                  {entry.note ? (
                    <span className={`ml-1.5 font-serif italic ${mutedColor}`}>({entry.note})</span>
                  ) : null}
                </>
              ) : (
                'Closed'
              )}
            </dd>
          </div>
        ))}
      </dl>

      {note ? <p className={`mt-3 text-sm italic ${mutedColor}`}>{note}</p> : null}
    </div>
  );
}
