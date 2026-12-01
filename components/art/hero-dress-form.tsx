interface HeroDressFormProps {
  /** Live business name overlaid onto the blank woven garment label at the nape. */
  labelName: string;
  /** Compact shoulders-to-waist crop for small screens. */
  compact?: boolean;
  className?: string;
}

/**
 * Hero editorial illustration: dress form on a turned wooden stand wearing a
 * half-pinned bridal gown, chalk lines on the bodice, brass pins along the hem,
 * tape measure draped over the shoulders, pin cushion and shears at the base,
 * and a translucent pattern-tissue sheet behind.
 *
 * Contains no business-specific text in the SVG; the nape label is live HTML.
 */
export function HeroDressForm({ labelName, compact = false, className = '' }: HeroDressFormProps) {
  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox={compact ? '50 34 320 275' : '0 0 440 580'}
        fill="none"
        role="img"
        aria-label="Tailor's dress form wearing a half-pinned wedding gown with a tape measure over the shoulders"
        className="h-auto w-full overflow-visible"
      >
        {/* Translucent pattern-tissue sheet behind dress form */}
        <g opacity="0.88">
          <path
            d="M36 42 L386 24 L408 492 L58 512 Z"
            fill="var(--tissue)"
            fillOpacity="0.82"
            stroke="var(--line)"
            strokeWidth="1.25"
          />
          {/* Pattern sheet dashed seam guide & grainline */}
          <path
            d="M58 66 L364 50 L382 468 L78 486 Z"
            stroke="var(--chalk)"
            strokeWidth="1"
            strokeDasharray="6 5"
            opacity="0.65"
          />
          <line x1="76" y1="112" x2="76" y2="278" stroke="var(--muted)" strokeWidth="1" opacity="0.55" />
          <path d="M72 120 L76 111 L80 120 M72 270 L76 279 L80 270" stroke="var(--muted)" strokeWidth="1" opacity="0.55" />
          {/* Pattern notches */}
          <polygon points="384,158 375,153 375,163" fill="var(--brass)" opacity="0.7" />
          <polygon points="386,170 377,165 377,175" fill="var(--brass)" opacity="0.7" />
        </g>

        {/* Turned wooden stand finial at neck */}
        <path
          d="M203 64 C203 52, 211 44, 220 44 C229 44, 237 52, 237 64 L232 82 H208 Z"
          fill="var(--brass)"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <ellipse cx="220" cy="44" rx="7" ry="4.5" fill="var(--brass)" stroke="currentColor" strokeWidth="1.25" />

        {/* Linen dress form neck & shoulders */}
        <path
          d="M196 82 H244 L250 104 C272 110, 294 120, 298 136 C288 158, 274 176, 268 198 C264 214, 254 234, 252 246 H188 C186 234, 176 214, 172 198 C166 176, 152 158, 142 136 C146 120, 168 110, 190 104 Z"
          fill="var(--paper)"
          fillOpacity="0.92"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />

        {/* Dress form centre seam & princess seams */}
        <line x1="220" y1="84" x2="220" y2="246" stroke="var(--muted)" strokeWidth="0.9" strokeDasharray="3 3" />
        <path d="M186 112 C180 156, 192 200, 196 246" stroke="var(--muted)" strokeWidth="0.9" opacity="0.65" />
        <path d="M254 112 C260 156, 248 200, 244 246" stroke="var(--muted)" strokeWidth="0.9" opacity="0.65" />

        {/* Half-pinned bridal bodice overlay */}
        <path
          d="M168 134 C186 150, 206 164, 220 176 C234 164, 254 150, 272 134 L268 196 C262 216, 254 234, 254 246 H186 C186 234, 178 216, 172 196 Z"
          fill="var(--tissue)"
          fillOpacity="0.78"
          stroke="currentColor"
          strokeWidth="1.25"
        />

        {/* Tailor's chalk fitting marks on bodice */}
        <path
          d="M174 156 C188 182, 186 216, 190 242"
          stroke="var(--chalk)"
          strokeWidth="1.35"
          strokeDasharray="5 4"
        />
        <path
          d="M266 156 C252 182, 254 216, 250 242"
          stroke="var(--chalk)"
          strokeWidth="1.35"
          strokeDasharray="5 4"
        />
        <path
          d="M188 212 H252"
          stroke="var(--chalk)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        {/* Waist stay ribbon in garnet */}
        <path
          d="M184 242 C206 248, 234 248, 256 242 L258 252 C234 258, 206 258, 182 252 Z"
          fill="var(--primary)"
          fillOpacity="0.88"
          stroke="currentColor"
          strokeWidth="1.1"
        />

        {/* Layered gown skirt with tulle translucency */}
        {!compact && (
          <g>
            {/* Underlayer silk */}
            <path
              d="M184 252 C142 308, 108 386, 86 456 C158 474, 282 474, 354 456 C332 386, 298 308, 256 252 Z"
              fill="var(--paper)"
              fillOpacity="0.8"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            {/* Translucent tulle overskirt with pinned-up hem fold */}
            <path
              d="M184 252 C152 316, 128 388, 110 444 C174 458, 266 458, 336 442 C314 384, 288 312, 256 252 Z"
              fill="var(--tissue)"
              fillOpacity="0.65"
              stroke="currentColor"
              strokeWidth="1.15"
            />
            {/* Draped vertical pleats */}
            <path d="M202 256 C188 326, 168 394, 152 454" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
            <path d="M220 258 C220 330, 222 396, 224 460" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
            <path d="M238 256 C254 326, 276 394, 294 452" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />

            {/* Chalk hem line */}
            <path
              d="M104 424 C174 440, 268 440, 338 422"
              stroke="var(--chalk)"
              strokeWidth="1.4"
              strokeDasharray="6 4"
            />

            {/* Brass-headed dressmaker pins along the hem */}
            {[
              { x: 126, y: 428 },
              { x: 168, y: 435 },
              { x: 214, y: 438 },
              { x: 262, y: 436 },
              { x: 308, y: 429 },
            ].map((pin) => (
              <g key={pin.x}>
                <line
                  x1={pin.x}
                  y1={pin.y - 11}
                  x2={pin.x + 2}
                  y2={pin.y + 10}
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle
                  cx={pin.x}
                  cy={pin.y - 12}
                  r="3.4"
                  fill="var(--brass)"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Turned wooden pedestal & tripod feet */}
            <rect x="215" y="468" width="10" height="62" fill="var(--brass)" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.25" />
            <ellipse cx="220" cy="494" rx="10" ry="5" fill="var(--brass)" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.15" />
            <path d="M216 524 C196 534, 174 544, 158 556" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M224 524 C244 534, 266 544, 282 556" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M220 526 V560" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

            {/* Pin cushion & tailor's shears at the base */}
            <g transform="translate(54, 496)">
              {/* Pin cushion */}
              <ellipse cx="42" cy="44" rx="28" ry="18" fill="var(--primary)" fillOpacity="0.82" stroke="currentColor" strokeWidth="1.25" />
              <path d="M22 44 C32 34, 52 34, 62 44" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
              <line x1="30" y1="20" x2="36" y2="38" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="29" cy="18" r="3" fill="var(--brass)" stroke="currentColor" strokeWidth="1" />
              <line x1="48" y1="14" x2="45" y2="34" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="48" cy="12" r="3" fill="var(--brass)" stroke="currentColor" strokeWidth="1" />
              <line x1="60" y1="22" x2="52" y2="38" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="61" cy="20" r="3" fill="var(--brass)" stroke="currentColor" strokeWidth="1" />
            </g>

            {/* Brass tailor's shears resting at bottom right */}
            <g transform="translate(290, 502)">
              <circle cx="22" cy="26" r="11" stroke="var(--brass)" strokeWidth="2.2" fill="none" />
              <circle cx="34" cy="46" r="13" stroke="var(--brass)" strokeWidth="2.2" fill="none" />
              <path d="M33 26 L108 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M44 40 L114 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="64" cy="31" r="2.2" fill="var(--brass)" stroke="currentColor" strokeWidth="1" />
            </g>
          </g>
        )}

        {/* Cloth tape measure draped over the shoulders and trailing off the right edge */}
        <g>
          {/* Left shoulder tail */}
          <path
            d="M196 102 C182 126, 178 164, 180 206 L194 206 C192 166, 196 130, 206 106 Z"
            fill="var(--tape)"
            stroke="var(--tape-ink)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Right shoulder trailing off the right edge */}
          <path
            d="M236 104 C254 134, 266 178, 294 218 C324 260, 376 266, 434 262 L434 277 C370 282, 314 274, 282 228 C254 186, 242 142, 226 108 Z"
            fill="var(--tape)"
            stroke="var(--tape-ink)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Tick marks on the draped tape */}
          <path
            d="M184 128 H191 M182 144 H190 M181 160 H189 M181 176 H189 M182 192 H190"
            stroke="var(--tape-ink)"
            strokeWidth="1.1"
          />
          <path
            d="M248 130 L256 126 M258 148 L266 144 M268 168 L276 164 M280 188 L288 184 M296 212 L303 206 M320 236 L325 229 M350 254 L353 246 M382 264 L384 256 M412 266 L413 258"
            stroke="var(--tape-ink)"
            strokeWidth="1.1"
          />
          {/* Brass ferrule tip on left tail */}
          <rect x="179.5" y="204" width="15" height="6" fill="var(--brass)" stroke="var(--tape-ink)" strokeWidth="1.1" />
        </g>

        {/* Blank woven garment label at the nape (text overlaid as live HTML below) */}
        <rect
          x="194"
          y="91"
          width="52"
          height="16"
          fill="#F7F2E8"
          stroke="#C8B99D"
          strokeWidth="1"
        />
      </svg>

      {/* Live HTML woven garment label overlaid at the nape of the dress form */}
      <div
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${
          compact ? 'top-[19.5%] w-[52%] max-w-[112px]' : 'top-[15.3%] w-[38%] max-w-[164px]'
        }`}
        aria-label={labelName}
      >
        <span className="woven-label block truncate px-2 py-0.5 text-center font-mono text-[8.5px] tracking-[0.09em] uppercase">
          {labelName}
        </span>
      </div>
    </div>
  );
}
