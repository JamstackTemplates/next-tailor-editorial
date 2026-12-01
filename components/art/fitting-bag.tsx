/**
 * Open garment bag with bridal shoes, a silk slip and a satin sash peeking out.
 * Used beside the "What to bring" checklist on /fittings/.
 */
export function FittingBag({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 360"
      fill="none"
      role="img"
      aria-label="Open garment bag with shoes, a slip and a satin sash"
      className={`h-auto w-full ${className}`}
    >
      {/* Brass hanger hook at top */}
      <path
        d="M170 46 C170 30, 186 28, 186 16 C186 8, 178 4, 170 4 C162 4, 155 10, 155 18"
        stroke="var(--brass)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Open garment bag silhouette */}
      <path
        d="M170 46 L278 96 L286 332 H54 L62 96 Z"
        fill="var(--tissue)"
        fillOpacity="0.82"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Folded-open front zip flap */}
      <path
        d="M170 46 L170 296 L272 260 L278 96 Z"
        fill="var(--paper)"
        fillOpacity="0.72"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="5 4"
      />
      {/* Centre zip teeth */}
      <line x1="170" y1="54" x2="170" y2="296" stroke="var(--brass)" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Silk slip hanging inside */}
      <path
        d="M116 106 L146 132 L176 106 L194 252 C164 260, 126 260, 96 252 Z"
        fill="var(--paper)"
        fillOpacity="0.92"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Thin slip straps */}
      <line x1="122" y1="84" x2="122" y2="112" stroke="currentColor" strokeWidth="1.15" />
      <line x1="170" y1="84" x2="170" y2="112" stroke="currentColor" strokeWidth="1.15" />
      {/* Lace edge detail on slip */}
      <path d="M100 242 C128 250, 162 250, 190 242" stroke="var(--chalk)" strokeWidth="1.1" strokeDasharray="3 3" />

      {/* Garnet satin sash draped over the right pocket */}
      <path
        d="M214 146 C236 140, 260 156, 266 196 C270 226, 262 266, 276 298 L252 302 C240 270, 246 232, 242 204 C238 176, 224 166, 206 164 Z"
        fill="var(--primary)"
        fillOpacity="0.82"
        stroke="currentColor"
        strokeWidth="1.2"
      />

      {/* Bridal heel shoes peeking out at the bottom */}
      <g transform="translate(32, 264)">
        <path
          d="M12 52 C28 52, 46 38, 66 20 C76 32, 92 44, 122 48 C134 50, 138 58, 128 62 H64 C48 62, 34 56, 24 62 H12 Z"
          fill="var(--paper)"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Heel */}
        <path d="M16 62 L14 82 H22 L25 62" fill="var(--brass)" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.2" />
        {/* Ankle strap */}
        <path d="M32 34 C44 26, 56 26, 62 32" stroke="var(--brass)" strokeWidth="1.35" strokeLinecap="round" />
      </g>

      {/* Brass tag pinned to the bag */}
      <g transform="translate(226, 70)">
        <rect x="0" y="0" width="54" height="24" fill="var(--tape)" fillOpacity="0.85" stroke="var(--tape-ink)" strokeWidth="1.1" />
        <circle cx="8" cy="12" r="2.5" fill="var(--paper)" stroke="var(--tape-ink)" strokeWidth="1" />
        <line x1="16" y1="9" x2="44" y2="9" stroke="var(--tape-ink)" strokeWidth="1" />
        <line x1="16" y1="15" x2="38" y2="15" stroke="var(--tape-ink)" strokeWidth="1" />
      </g>
    </svg>
  );
}
