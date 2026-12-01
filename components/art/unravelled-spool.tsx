/**
 * 404 illustration: a wooden spool on its side with a garnet thread looping
 * and tangling across the width to a lone brass-headed dressmaker's pin.
 */
export function UnravelledSpool({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 920 180"
      fill="none"
      role="img"
      aria-label="Tipped wooden spool with an unravelled garnet thread leading to a lone brass pin"
      className={`h-auto w-full ${className}`}
    >
      {/* Spool lying on its side at the left */}
      <g transform="translate(26, 58) rotate(-14)">
        <rect x="0" y="0" width="12" height="68" rx="3" fill="var(--brass)" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.25" />
        <rect x="12" y="8" width="58" height="52" fill="var(--primary)" fillOpacity="0.84" stroke="currentColor" strokeWidth="1.25" />
        <path d="M24 8 V60 M36 8 V60 M48 8 V60 M60 8 V60" stroke="var(--paper)" strokeWidth="0.9" opacity="0.4" />
        <rect x="70" y="0" width="12" height="68" rx="3" fill="var(--brass)" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.25" />
      </g>

      {/* Looping, tangling garnet thread across the width */}
      <path
        d="M112 96 C168 128, 224 44, 286 78 C334 104, 294 148, 350 134 C412 118, 428 42, 496 62 C548 78, 514 140, 584 128 C648 118, 666 56, 738 82 C784 98, 804 122, 858 108"
        stroke="var(--primary)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Faint chalk seam line underneath */}
      <line x1="124" y1="148" x2="846" y2="148" stroke="var(--chalk)" strokeWidth="1.1" strokeDasharray="6 6" opacity="0.6" />

      {/* Lone brass-headed dressmaker's pin at the right */}
      <g transform="translate(838, 68)">
        <line x1="42" y1="16" x2="10" y2="54" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="46" cy="12" r="8.5" fill="var(--brass)" stroke="currentColor" strokeWidth="1.35" />
        <circle cx="43.5" cy="9.5" r="2.2" fill="var(--tape)" opacity="0.85" />
      </g>
    </svg>
  );
}
