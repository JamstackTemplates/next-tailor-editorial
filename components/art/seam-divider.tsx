interface SeamDividerProps {
  className?: string;
  /** Render light-on-dark stroke for dark bands. */
  inverted?: boolean;
}

/** Dashed seam-stitch divider with pattern notches and a needle pulling garnet thread. */
export function SeamDivider({ className = '', inverted = false }: SeamDividerProps) {
  const stroke = inverted ? 'var(--garment-bag-line)' : 'var(--line)';
  const notch = inverted ? 'var(--brass)' : 'var(--brass)';
  const needle = inverted ? 'var(--garment-bag-ink)' : 'var(--ink)';

  return (
    <div className={`w-full overflow-hidden select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 32" fill="none" className="h-7 w-full" preserveAspectRatio="none">
        {/* Dashed stitch line */}
        <line
          x1="0"
          y1="16"
          x2="1118"
          y2="16"
          stroke={stroke}
          strokeWidth="1.25"
          strokeDasharray="8 6"
        />
        {/* Pattern notch triangles along the seam */}
        <polygon points="160,16 168,8 176,16" fill={notch} fillOpacity="0.55" stroke={needle} strokeWidth="1" />
        <polygon points="585,16 593,8 601,16" fill={notch} fillOpacity="0.55" stroke={needle} strokeWidth="1" />
        <polygon points="597,16 605,8 613,16" fill={notch} fillOpacity="0.55" stroke={needle} strokeWidth="1" />
        <polygon points="970,16 978,8 986,16" fill={notch} fillOpacity="0.55" stroke={needle} strokeWidth="1" />
        {/* Looping garnet thread */}
        <path
          d="M1118 16 C1132 16, 1136 6, 1148 9 C1160 12, 1152 25, 1168 23 C1180 21, 1188 15, 1198 14"
          stroke="var(--primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Angled needle */}
        <line x1="1102" y1="24" x2="1152" y2="7" stroke={needle} strokeWidth="1.5" strokeLinecap="round" />
        <ellipse
          cx="1146"
          cy="9"
          rx="2.6"
          ry="1"
          transform="rotate(-19 1146 9)"
          fill={inverted ? 'var(--garment-bag)' : 'var(--paper)'}
          stroke={needle}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
