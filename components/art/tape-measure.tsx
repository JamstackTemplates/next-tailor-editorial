import { SiteLink } from '../site-link';

export interface TapePin {
  id: string;
  /** Numeric position along the tape scale. */
  value: number;
  /** Primary HTML label next to the pin. */
  label: string;
  /** Optional secondary metadata (e.g. "15 days" or "12–10 wks"). */
  sublabel?: string;
  /** Optional internal link when clicking the pinned label. */
  href?: string;
  /** Offset lane to avoid overlapping nearby labels on horizontal tapes. */
  lane?: 'top' | 'bottom';
}

export interface TapeBracket {
  id: string;
  from: number;
  to: number;
  label?: string;
}

interface TapeMeasureProps {
  min: number;
  max: number;
  /** Tick interval for printed numerals. */
  step: number;
  /** Count down from max to min (used on Fittings countdown tape). */
  reverse?: boolean;
  /** Short generic unit label printed on the brass end-cap ("DAYS", "WKS"). */
  unit?: string;
  pins?: readonly TapePin[];
  brackets?: readonly TapeBracket[];
  /** Horizontal on md+, vertical on mobile when true. */
  responsive?: boolean;
  /** Dark surface styling for labels outside the yellow tape. */
  onDark?: boolean;
  /** Marker at zero end (e.g. "Your date"). */
  zeroLabel?: string;
  className?: string;
}

function percentAlong(value: number, min: number, max: number, reverse: boolean): number {
  const clamped = Math.max(min, Math.min(max, value));
  const ratio = (clamped - min) / (max - min || 1);
  return (reverse ? 1 - ratio : ratio) * 100;
}

/**
 * Signature cloth tape measure: yellow cloth with ink ticks, Xanh Mono numerals,
 * curled brass end-tab, chalk window brackets, and interactive brass-headed pins.
 */
export function TapeMeasure({
  min,
  max,
  step,
  reverse = false,
  unit = '',
  pins = [],
  brackets = [],
  responsive = true,
  onDark = false,
  zeroLabel,
  className = '',
}: TapeMeasureProps) {
  const ticks: number[] = [];
  for (let v = min; v <= max; v += step) {
    ticks.push(v);
  }
  const minorStep = step >= 4 ? step / 4 : step / 2;
  const minorTicks: number[] = [];
  for (let v = min; v <= max + 0.001; v += minorStep) {
    minorTicks.push(Number(v.toFixed(2)));
  }

  const labelColor = onDark ? 'text-bag-ink' : 'text-ink';
  const sublabelColor = onDark ? 'text-bag-muted' : 'text-muted';

  return (
    <div className={`w-full ${className}`}>
      {/* Horizontal tape (desktop, or always when responsive=false) */}
      <div className={responsive ? 'hidden md:block' : 'block'}>
        <div className="relative pt-24 pb-24">
          {/* Chalk brackets for stage windows */}
          {brackets.map((bracket) => {
            const start = percentAlong(bracket.from, min, max, reverse);
            const end = percentAlong(bracket.to, min, max, reverse);
            const left = Math.min(start, end);
            const width = Math.max(Math.abs(end - start), 2.5);
            return (
              <div
                key={bracket.id}
                style={{ left: `${left}%`, width: `${width}%` }}
                className="pointer-events-none absolute top-[5.35rem] h-14 border-x border-t border-dashed border-chalk bg-chalk/15"
                aria-hidden="true"
              />
            );
          })}

          {/* Yellow cloth tape strip with curled brass ferrule */}
          <div className="relative flex h-12 items-center border-y border-tape-ink/60 bg-tape text-tape-ink shadow-sm">
            {/* Curled brass end-cap */}
            <div
              className="flex h-full w-11 shrink-0 items-center justify-center border-r border-tape-ink/60 bg-brass/85 font-mono text-[10px] tracking-[0.14em] text-tape-ink uppercase"
              aria-hidden="true"
            >
              {unit || '0'}
            </div>

            {/* Ruler scale area */}
            <div className="relative h-full flex-1">
              {/* Minor ticks */}
              {minorTicks.map((val) => {
                const pos = percentAlong(val, min, max, reverse);
                const isMajor = Math.abs((val - min) % step) < 0.01;
                return (
                  <span
                    key={`t-${val}`}
                    style={{ left: `${pos}%` }}
                    className={`absolute top-0 w-px bg-tape-ink/75 ${isMajor ? 'h-4' : 'h-2.5 opacity-60'}`}
                    aria-hidden="true"
                  />
                );
              })}

              {/* Major numerals */}
              {ticks.map((val) => {
                const pos = percentAlong(val, min, max, reverse);
                return (
                  <span
                    key={`n-${val}`}
                    style={{ left: `${pos}%` }}
                    className="absolute bottom-1.5 -translate-x-1/2 font-mono text-xs tracking-wider text-tape-ink select-none"
                    aria-hidden="true"
                  >
                    {val}
                  </span>
                );
              })}

              {/* Zero / Event-date brass marker */}
              {zeroLabel ? (
                <div
                  style={{ left: `${percentAlong(0, min, max, reverse)}%` }}
                  className="absolute -bottom-12 -translate-x-1/2 whitespace-nowrap text-center"
                >
                  <span className="inline-block border border-brass bg-brass/25 px-2.5 py-0.5 font-mono text-[11px] tracking-[0.14em] uppercase">
                    {zeroLabel}
                  </span>
                </div>
              ) : null}

              {/* Pinned markers */}
              {pins.map((pin, idx) => {
                const pos = percentAlong(pin.value, min, max, reverse);
                const lane = pin.lane ?? (idx % 2 === 0 ? 'top' : 'bottom');
                const content = (
                  <span className="block text-left">
                    <span className={`pin-label block font-serif text-sm leading-snug ${labelColor}`}>
                      {pin.label}
                    </span>
                    {pin.sublabel ? (
                      <span className={`block font-mono text-[11px] tracking-wider uppercase ${sublabelColor}`}>
                        {pin.sublabel}
                      </span>
                    ) : null}
                  </span>
                );

                return (
                  <div
                    key={pin.id}
                    style={{ left: `${pos}%` }}
                    className={`pin-marker absolute z-10 -translate-x-1/2 ${
                      lane === 'top' ? 'bottom-[calc(100%-6px)]' : 'top-[calc(100%-6px)]'
                    }`}
                  >
                    <div className={`flex flex-col items-center ${lane === 'bottom' ? 'flex-col-reverse' : ''}`}>
                      {/* Label card */}
                      <div className="mb-1.5 w-32 max-w-[8.5rem] px-1 text-center">
                        {pin.href ? (
                          <SiteLink href={pin.href} className="block no-underline focus-visible:underline">
                            {content}
                          </SiteLink>
                        ) : (
                          <div tabIndex={0} className="cursor-default outline-none">
                            {content}
                          </div>
                        )}
                      </div>
                      {/* Pin stem & brass head */}
                      <div className={`flex flex-col items-center ${lane === 'bottom' ? 'flex-col-reverse' : ''}`} aria-hidden="true">
                        <span className="h-3.5 w-3.5 rounded-full border border-tape-ink bg-brass shadow-xs" />
                        <span className="h-5 w-[1.5px] bg-tape-ink" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right curled end */}
            <div className="h-full w-4 shrink-0 border-l border-tape-ink/40 bg-brass/70" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Vertical tape (mobile) */}
      {responsive ? (
        <div className="md:hidden">
          <div className="relative flex gap-5 py-2">
            {/* Vertical yellow cloth strip */}
            <div className="relative w-12 shrink-0 border-x border-tape-ink/60 bg-tape text-tape-ink">
              <div
                className="flex h-8 w-full items-center justify-center border-b border-tape-ink/60 bg-brass/85 font-mono text-[10px] tracking-[0.14em] uppercase"
                aria-hidden="true"
              >
                {unit || '0'}
              </div>
              <div className="relative py-3" style={{ minHeight: `${Math.max(pins.length * 76, 260)}px` }}>
                {ticks.map((val) => {
                  const pos = percentAlong(val, min, max, reverse);
                  return (
                    <div
                      key={`vn-${val}`}
                      style={{ top: `${pos}%` }}
                      className="absolute right-0 left-0 flex -translate-y-1/2 items-center justify-between pr-1.5"
                      aria-hidden="true"
                    >
                      <span className="h-px w-3 bg-tape-ink/80" />
                      <span className="font-mono text-[11px] text-tape-ink">{val}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Labels stacked cleanly on the right */}
            <ol className="flex flex-1 flex-col justify-between gap-4 py-4">
              {pins.map((pin) => (
                <li key={pin.id} className="pin-marker relative flex items-start gap-3">
                  <span
                    className="mt-1.5 inline-flex h-3 w-3 shrink-0 rounded-full border border-tape-ink bg-brass"
                    aria-hidden="true"
                  />
                  <div>
                    {pin.href ? (
                      <SiteLink href={pin.href} className={`pin-label font-serif text-base no-underline ${labelColor}`}>
                        {pin.label}
                      </SiteLink>
                    ) : (
                      <span className={`pin-label font-serif text-base ${labelColor}`}>{pin.label}</span>
                    )}
                    {pin.sublabel ? (
                      <p className={`mt-0.5 font-mono text-xs tracking-wider uppercase ${sublabelColor}`}>
                        {pin.sublabel}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
              {zeroLabel ? (
                <li className="pt-1">
                  <span className="inline-block border border-brass bg-brass/20 px-2.5 py-0.5 font-mono text-[11px] tracking-[0.14em] uppercase">
                    {zeroLabel}
                  </span>
                </li>
              ) : null}
            </ol>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Full-width decorative cloth tape strip for the bottom edge of the Home hero.
 * Shows generic numerals only.
 */
export function HeroTapeStrip({ className = '' }: { className?: string }) {
  const marks = Array.from({ length: 24 }, (_, i) => i + 1);
  return (
    <div
      className={`hero-tape-reveal no-print relative flex h-10 w-full items-center overflow-hidden border-y border-tape-ink/65 bg-tape text-tape-ink select-none ${className}`}
      aria-hidden="true"
    >
      <div className="flex h-full w-10 shrink-0 items-center justify-center border-r border-tape-ink/60 bg-brass/85 font-mono text-[10px] tracking-widest uppercase">
        CM
      </div>
      <div className="flex flex-1 items-stretch justify-between px-3">
        {marks.map((num) => (
          <div key={num} className="relative flex flex-col items-center justify-between py-0.5">
            <span className="block h-2.5 w-px bg-tape-ink/80" />
            <span className="font-mono text-[11px] leading-none text-tape-ink">{num}</span>
          </div>
        ))}
      </div>
      <div className="h-full w-5 shrink-0 border-l border-tape-ink/50 bg-brass/75" />
    </div>
  );
}

/**
 * Mini tape segment for each alteration row on /alterations/, showing turnaround working days.
 */
export function MiniTape({ days, maxDays = 20 }: { days: number; maxDays?: number }) {
  const pct = Math.max(14, Math.min(100, Math.round((days / maxDays) * 100)));
  return (
    <div className="inline-flex items-center gap-2.5" aria-label={`${days} working ${days === 1 ? 'day' : 'days'}`}>
      <div
        className="relative h-5 w-24 overflow-hidden border border-tape-ink/45 bg-paper/70"
        aria-hidden="true"
      >
        <div
          style={{ width: `${pct}%` }}
          className="h-full border-r border-tape-ink/60 bg-tape"
        >
          <div
            className="h-2 w-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #1F1B1E 0, #1F1B1E 1px, transparent 1px, transparent 6px)',
              opacity: 0.55,
            }}
          />
        </div>
      </div>
      <span className="font-mono text-xs tracking-wider text-muted uppercase">
        {days} {days === 1 ? 'day' : 'days'}
      </span>
    </div>
  );
}
