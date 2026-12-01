'use client';

import { useEffect, useState } from 'react';
import { openingStatus, type OpeningHours, type OpeningStatus } from '../lib/hours';
import { site } from '../lib/site';

interface OpenBadgeProps {
  hours: readonly OpeningHours[];
  /** Render for dark garment-bag surfaces. */
  inverted?: boolean;
  className?: string;
}

/**
 * Browser-only open-now status chip in the configured IANA time zone.
 * Refreshes every minute; static/no-JS output stays neutral (renders nothing).
 */
export function OpenBadge({ hours, inverted = false, className = '' }: OpenBadgeProps) {
  const [status, setStatus] = useState<OpeningStatus | null>(null);

  useEffect(() => {
    if (hours.length === 0 || !site.timeZone) return;
    const update = () => setStatus(openingStatus(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  if (!status || hours.length === 0) return null;

  const chipStyle = inverted
    ? status.open
      ? 'border-tape/60 bg-tape/15 text-bag-ink'
      : 'border-bag-line bg-bag-surface text-bag-muted'
    : status.open
      ? 'border-primary/45 bg-primary/10 text-ink'
      : 'border-line bg-paper text-muted';

  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-xs tracking-wider ${chipStyle} ${className}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${status.open ? 'bg-primary' : 'bg-muted'}`}
        aria-hidden="true"
      />
      <span>{status.label}</span>
    </span>
  );
}
