/**
 * Purely decorative background art drawn from the cutting table: chalk drafting
 * lines, a running thread with its needle, tailor's chalk marks and wedding rings.
 * Every piece is aria-hidden, ignores pointer events and is dropped from print.
 * Colour comes from `currentColor` so each section can tint it with a text utility.
 */

interface BackdropProps {
  className?: string;
}

const base = 'decor no-print pointer-events-none select-none';

/** Small scissors glyph sitting on a cut line, centred on (x, y). */
function Scissors({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} strokeWidth="1.4" fill="none">
      <circle cx="-14" cy="-6" r="5" />
      <circle cx="-14" cy="6" r="5" />
      <path d="M-9.5 -4 L14 5 M-9.5 4 L14 -5" strokeLinecap="round" />
    </g>
  );
}

/** Chalk cross used as a fitting mark. */
function Cross({ x, y, size = 7 }: { x: number; y: number; size?: number }) {
  return <path d={`M${x - size} ${y - size} L${x + size} ${y + size} M${x + size} ${y - size} L${x - size} ${y + size}`} strokeLinecap="round" />;
}

/**
 * Pattern-drafting lines spread across a hero: a dashed cutting line with
 * scissors, a grainline arrow, a dart, a dimension line and chalk crosses.
 */
export function DraftingLines({ className = '' }: BackdropProps) {
  return (
    <svg
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={`${base} absolute inset-0 h-full w-full ${className}`}
    >
      {/* Long cutting line sweeping beneath the headline */}
      <path
        d="M-20 610 C 180 560, 330 650, 560 600 S 900 470, 1180 520 S 1400 600, 1470 560"
        strokeWidth="1.4"
        strokeDasharray="12 9"
      />
      <Scissors x={560} y={600} rotate={-12} />
      <polygon points="300,598 310,590 310,606" fill="currentColor" stroke="none" />
      <polygon points="880,510 890,502 890,518" fill="currentColor" stroke="none" />

      {/* Seam allowance running parallel to the cut line */}
      <path
        d="M-20 630 C 180 580, 330 670, 560 620 S 900 490, 1180 540 S 1400 620, 1470 580"
        strokeWidth="0.9"
        strokeDasharray="3 6"
        opacity="0.7"
      />

      {/* Grainline arrow in the left margin */}
      <g strokeWidth="1.3">
        <line x1="34" y1="120" x2="34" y2="420" />
        <path d="M27 132 L34 118 L41 132 M27 408 L34 422 L41 408" />
      </g>

      {/* Waist dart above the headline area */}
      <path d="M690 40 L712 210 L734 40" strokeWidth="1.1" strokeDasharray="5 5" />
      <circle cx="712" cy="210" r="3" fill="currentColor" stroke="none" />

      {/* Dimension line with end ticks at the top */}
      <g strokeWidth="1">
        <line x1="120" y1="34" x2="560" y2="34" />
        <path d="M120 26 V42 M560 26 V42 M130 29 L120 34 L130 39 M550 29 L560 34 L550 39" />
        {Array.from({ length: 21 }, (_, i) => (
          <line key={i} x1={142 + i * 19.9} y1="34" x2={142 + i * 19.9} y2={i % 5 === 0 ? 28 : 31} />
        ))}
      </g>

      {/* Chalk fitting crosses */}
      <g strokeWidth="1.6">
        <Cross x={1010} y={92} />
        <Cross x={1376} y={240} size={6} />
        <Cross x={640} y={440} size={5} />
        <Cross x={88} y={520} size={6} />
      </g>

      {/* French-curve hip line on the far right */}
      <path d="M1400 60 C 1330 140, 1330 300, 1410 380" strokeWidth="1.2" strokeDasharray="2 5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * A single garnet thread wandering across a band and ending in a needle,
 * with a short running stitch where it passes through the cloth.
 */
export function ThreadRun({ className = '' }: BackdropProps) {
  return (
    <svg
      viewBox="0 0 1200 180"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={`${base} absolute ${className}`}
    >
      <path
        d="M-10 120 C 120 40, 220 170, 360 110 S 560 30, 690 90 S 880 160, 990 80"
        stroke="var(--primary)"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M990 80 L1010 66 M1024 56 L1044 42 M1058 33 L1078 20"
        stroke="var(--primary)"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1="1078"
        y1="20"
        x2="1150"
        y2="-12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Loose tailor's chalk marks: a fitting arc, crosses and a balance line. */
export function ChalkMarks({ className = '' }: BackdropProps) {
  return (
    <svg
      viewBox="0 0 420 300"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      className={`${base} absolute ${className}`}
    >
      <path d="M20 250 C 90 120, 250 70, 400 96" strokeWidth="3.2" strokeDasharray="1 7" />
      <path d="M36 272 C 110 150, 260 104, 404 124" strokeWidth="1.2" opacity="0.7" />
      <g strokeWidth="2.4">
        <Cross x={120} y={190} size={9} />
        <Cross x={300} y={70} size={8} />
      </g>
      <path d="M220 210 h120 M220 222 h80" strokeWidth="2" opacity="0.8" />
      <path d="M352 210 l14 6 -14 6" strokeWidth="2" opacity="0.8" />
    </svg>
  );
}

/** Two interlocking wedding bands outlined in a single stroke. */
export function WeddingRings({ className = '' }: BackdropProps) {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={`${base} absolute ${className}`}
    >
      <circle cx="120" cy="120" r="82" strokeWidth="2" />
      <circle cx="120" cy="120" r="70" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="208" cy="120" r="82" strokeWidth="2" />
      <circle cx="208" cy="120" r="70" strokeWidth="1" strokeDasharray="4 6" />
      <path d="M208 6 L222 22 L208 38 L194 22 Z M194 22 H222" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
