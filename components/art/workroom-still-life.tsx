/**
 * Workroom still life: thimble, triangular tailor's chalk, three thread spools,
 * linen pin cushion with brass pins, and a seam ripper resting on a fold of fabric.
 * No business-specific text.
 */
export function WorkroomStillLife({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 380 300"
      fill="none"
      role="img"
      aria-label="Workroom tools: thimble, tailor's chalk, thread spools, pin cushion and seam ripper on folded fabric"
      className={`h-auto w-full ${className}`}
    >
      {/* Folded silk/tissue fabric drape */}
      <path
        d="M24 218 C72 172, 168 156, 256 178 C306 190, 344 176, 360 158 L352 266 C272 284, 128 286, 32 258 Z"
        fill="var(--tissue)"
        fillOpacity="0.85"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M44 236 C122 204, 218 202, 338 228"
        stroke="var(--chalk)"
        strokeWidth="1.15"
        strokeDasharray="6 4"
      />

      {/* Three thread spools (ivory, chalk blue, garnet) */}
      {/* Spool 1: Ivory */}
      <g transform="translate(56, 62)">
        <rect x="6" y="0" width="46" height="9" rx="2" fill="var(--brass)" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.25" />
        <rect x="11" y="9" width="36" height="58" fill="var(--paper)" stroke="currentColor" strokeWidth="1.25" />
        <path d="M11 20 H47 M11 32 H47 M11 44 H47 M11 56 H47" stroke="var(--line)" strokeWidth="1" />
        <rect x="6" y="67" width="46" height="9" rx="2" fill="var(--brass)" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.25" />
      </g>

      {/* Spool 2: Chalk blue */}
      <g transform="translate(116, 44)">
        <rect x="6" y="0" width="44" height="9" rx="2" fill="var(--brass)" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.25" />
        <rect x="11" y="9" width="34" height="66" fill="var(--chalk)" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.25" />
        <path d="M11 22 H45 M11 35 H45 M11 48 H45 M11 61 H45" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        <rect x="6" y="75" width="44" height="9" rx="2" fill="var(--brass)" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.25" />
      </g>

      {/* Spool 3: Garnet */}
      <g transform="translate(174, 72)">
        <rect x="6" y="0" width="44" height="9" rx="2" fill="var(--brass)" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.25" />
        <rect x="11" y="9" width="34" height="52" fill="var(--primary)" fillOpacity="0.82" stroke="currentColor" strokeWidth="1.25" />
        <path d="M11 20 H45 M11 32 H45 M11 44 H45" stroke="var(--paper)" strokeWidth="0.8" opacity="0.4" />
        <rect x="6" y="61" width="44" height="9" rx="2" fill="var(--brass)" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.25" />
        {/* Trailing garnet thread */}
        <path d="M45 48 C78 54, 72 96, 102 106 C126 114, 134 94, 152 106" stroke="var(--primary)" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Pin cushion with brass pins */}
      <g transform="translate(238, 128)">
        <ellipse cx="48" cy="54" rx="44" ry="26" fill="var(--primary)" fillOpacity="0.78" stroke="currentColor" strokeWidth="1.25" />
        <path d="M16 54 C30 38, 66 38, 80 54" stroke="currentColor" strokeWidth="1" opacity="0.45" />
        <circle cx="48" cy="48" r="4" fill="var(--brass)" stroke="currentColor" strokeWidth="1" />
        {/* Pins stuck into cushion */}
        <line x1="28" y1="16" x2="36" y2="42" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="27" cy="14" r="4" fill="var(--brass)" stroke="currentColor" strokeWidth="1.1" />
        <line x1="54" y1="8" x2="50" y2="36" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="54" cy="6" r="4" fill="var(--brass)" stroke="currentColor" strokeWidth="1.1" />
        <line x1="78" y1="20" x2="64" y2="42" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="79" cy="18" r="4" fill="var(--brass)" stroke="currentColor" strokeWidth="1.1" />
      </g>

      {/* Triangular tailor's chalk */}
      <g transform="translate(46, 166)">
        <path
          d="M42 6 L84 72 C58 78, 26 78, 2 72 Z"
          fill="var(--chalk)"
          fillOpacity="0.28"
          stroke="var(--chalk)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M22 52 H62" stroke="var(--chalk)" strokeWidth="1.1" strokeDasharray="3 3" />
      </g>

      {/* Brass thimble */}
      <g transform="translate(152, 164)">
        <path
          d="M12 56 L18 14 C20 5, 28 2, 34 2 C40 2, 48 5, 50 14 L56 56 Z"
          fill="var(--brass)"
          fillOpacity="0.38"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <line x1="8" y1="56" x2="60" y2="56" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        {[24, 34, 44].map((x) => (
          <g key={x}>
            <circle cx={x} cy="20" r="1.2" fill="currentColor" />
            <circle cx={x - 3} cy="30" r="1.2" fill="currentColor" />
            <circle cx={x + 2} cy="40" r="1.2" fill="currentColor" />
          </g>
        ))}
      </g>

      {/* Seam ripper resting diagonally across the foreground */}
      <g transform="translate(168, 232) rotate(-11)">
        <rect x="0" y="6" width="84" height="12" rx="6" fill="var(--paper)" stroke="currentColor" strokeWidth="1.25" />
        <rect x="84" y="8" width="12" height="8" fill="var(--brass)" stroke="currentColor" strokeWidth="1.1" />
        <path d="M96 10 L132 7 C124 12, 118 15, 110 15 L96 14 Z" fill="var(--line)" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="116" cy="14" r="2.2" fill="var(--primary)" />
      </g>
    </svg>
  );
}
