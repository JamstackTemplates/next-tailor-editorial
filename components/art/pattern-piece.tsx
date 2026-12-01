import type { PatternMotif } from '../../content/alterations';

interface PatternPieceProps {
  motif: PatternMotif;
  className?: string;
}

/**
 * Architectural sewing pattern piece with cutting line, dashed seam allowance,
 * notches and grainline arrow. No business-specific text.
 */
export function PatternPiece({ motif, className = 'h-48 w-48' }: PatternPieceProps) {
  if (motif === 'bodice') {
    return (
      <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
        {/* Outer cutting line */}
        <path
          d="M52 34 L94 28 C108 58, 134 58, 148 28 L188 38 C176 74, 178 106, 200 124 L178 210 C142 200, 98 200, 62 210 L42 124 C64 106, 66 74, 52 34 Z"
          fill="var(--paper)"
          fillOpacity="0.6"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Dashed seam allowance */}
        <path
          d="M64 44 L92 40 C106 68, 136 68, 150 40 L176 48 C165 80, 168 110, 186 126 L168 198 C138 190, 102 190, 72 198 L54 126 C72 110, 75 80, 64 44 Z"
          stroke="var(--chalk)"
          strokeWidth="1.15"
          strokeDasharray="5 4"
        />
        {/* Waist dart */}
        <path d="M98 202 L106 138 L114 202" stroke="var(--chalk)" strokeWidth="1.1" strokeDasharray="3 3" />
        <path d="M130 202 L138 138 L146 202" stroke="var(--chalk)" strokeWidth="1.1" strokeDasharray="3 3" />
        {/* Grainline arrow */}
        <line x1="120" y1="74" x2="120" y2="178" stroke="currentColor" strokeWidth="1.2" />
        <path d="M115 82 L120 73 L125 82 M115 170 L120 179 L125 170" stroke="currentColor" strokeWidth="1.2" />
        {/* Notches */}
        <polygon points="56,94 64,90 64,98" fill="var(--brass)" />
        <polygon points="184,94 176,90 176,98" fill="var(--brass)" />
        <polygon points="184,104 176,100 176,108" fill="var(--brass)" />
        {/* Brass pin */}
        <line x1="156" y1="68" x2="138" y2="86" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="158" cy="66" r="4" fill="var(--brass)" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    );
  }

  if (motif === 'skirt-panel') {
    return (
      <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
        {/* Flared gore skirt panel */}
        <path
          d="M84 26 C108 32, 132 32, 156 26 L204 204 C150 220, 90 220, 36 204 Z"
          fill="var(--paper)"
          fillOpacity="0.6"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Dashed seam allowance */}
        <path
          d="M92 38 C111 43, 129 43, 148 38 L190 194 C144 207, 96 207, 50 194 Z"
          stroke="var(--chalk)"
          strokeWidth="1.15"
          strokeDasharray="5 4"
        />
        {/* Hem fold line */}
        <path d="M44 178 C94 191, 146 191, 196 178" stroke="var(--primary)" strokeWidth="1.15" strokeDasharray="4 4" />
        {/* Grainline */}
        <line x1="120" y1="56" x2="120" y2="168" stroke="currentColor" strokeWidth="1.2" />
        <path d="M115 64 L120 55 L125 64 M115 160 L120 169 L125 160" stroke="currentColor" strokeWidth="1.2" />
        {/* Hip notches */}
        <polygon points="68,88 76,84 74,92" fill="var(--brass)" />
        <polygon points="172,88 164,84 166,92" fill="var(--brass)" />
      </svg>
    );
  }

  if (motif === 'jacket-sleeve') {
    return (
      <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
        {/* Tailored two-piece sleeve curve */}
        <path
          d="M72 68 C82 26, 138 22, 162 60 C178 86, 174 148, 190 206 L112 216 C100 162, 62 110, 72 68 Z"
          fill="var(--paper)"
          fillOpacity="0.6"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Seam allowance */}
        <path
          d="M84 72 C92 38, 134 36, 152 66 C166 90, 163 144, 176 196 L120 203 C109 154, 76 108, 84 72 Z"
          stroke="var(--chalk)"
          strokeWidth="1.15"
          strokeDasharray="5 4"
        />
        {/* Working cuff buttonholes */}
        <line x1="158" y1="176" x2="170" y2="174" stroke="var(--primary)" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="160" y1="184" x2="172" y2="182" stroke="var(--primary)" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="162" y1="192" x2="174" y2="190" stroke="var(--primary)" strokeWidth="1.4" strokeLinecap="round" />
        {/* Grainline */}
        <line x1="126" y1="62" x2="146" y2="184" stroke="currentColor" strokeWidth="1.2" />
        <path d="M122 71 L126 61 L132 69 M140 177 L146 185 L150 175" stroke="currentColor" strokeWidth="1.2" />
        {/* Crown notch */}
        <polygon points="116,32 112,41 120,41" fill="var(--brass)" />
      </svg>
    );
  }

  // hanger motif
  return (
    <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
      {/* Pattern sheet behind hanger */}
      <rect
        x="38"
        y="46"
        width="164"
        height="148"
        fill="var(--paper)"
        fillOpacity="0.55"
        stroke="var(--chalk)"
        strokeWidth="1.15"
        strokeDasharray="5 4"
      />
      {/* Brass hook */}
      <path
        d="M120 82 C120 66, 138 64, 138 48 C138 36, 128 28, 118 28 C108 28, 100 35, 100 45"
        stroke="var(--brass)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Sculpted wooden hanger */}
      <path
        d="M120 82 L212 140 C218 144, 215 156, 206 156 H34 C25 156, 22 144, 28 140 Z"
        fill="var(--tissue)"
        fillOpacity="0.82"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Garment ribbon loop */}
      <path d="M72 156 C80 184, 160 184, 168 156" stroke="var(--primary)" strokeWidth="1.25" strokeDasharray="4 3" />
      {/* Steam wisps */}
      <path d="M84 128 C78 118, 90 112, 84 102" stroke="var(--chalk)" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M156 128 C150 118, 162 112, 156 102" stroke="var(--chalk)" strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  );
}
