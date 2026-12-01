import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/** Brass-headed dressmaker's pin icon (1.25px ink line). */
export function PinIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <line x1="15.5" y1="8.5" x2="4.5" y2="19.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="17.5" cy="6.5" r="3.25" fill="var(--brass)" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

/** Sewing needle pulling garnet thread. */
export function NeedleIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M19.5 4.5 L4.5 19.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <ellipse cx="17.2" cy="6.8" rx="1.6" ry="0.7" transform="rotate(-45 17.2 6.8)" fill="var(--paper)" stroke="currentColor" strokeWidth="1" />
      <path d="M17.5 6.5 C21 9, 19 15, 13.5 16.5 C9.5 17.6, 12 21, 18 20.5" stroke="var(--primary)" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

/** Tailor's thimble icon. */
export function ThimbleIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M7.5 18.5 L8.8 7.5 C9.1 5.2 10.4 4 12 4 C13.6 4 14.9 5.2 15.2 7.5 L16.5 18.5 Z" fill="var(--brass)" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M6.5 18.5 H17.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="10.8" cy="9" r="0.65" fill="currentColor" />
      <circle cx="13.2" cy="9" r="0.65" fill="currentColor" />
      <circle cx="12" cy="11.5" r="0.65" fill="currentColor" />
      <circle cx="10.2" cy="14" r="0.65" fill="currentColor" />
      <circle cx="13.8" cy="14" r="0.65" fill="currentColor" />
    </svg>
  );
}

/** Tailor's shears icon. */
export function ShearsIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="6.5" cy="7.5" r="2.75" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="6.5" cy="16.5" r="2.75" stroke="currentColor" strokeWidth="1.25" />
      <path d="M9 8.8 L20 15.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M9 15.2 L20 8.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="13" cy="12" r="1" fill="var(--brass)" />
    </svg>
  );
}

/** Wooden garment hanger icon. */
export function HangerIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M12 8.5 C12 7 13.8 6.8 13.8 5.2 C13.8 4 12.8 3.2 11.7 3.2 C10.6 3.2 9.8 3.9 9.8 5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M12 8.5 L20.5 14.5 C21.2 15 20.9 16.5 19.8 16.5 H4.2 C3.1 16.5 2.8 15 3.5 14.5 Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    </svg>
  );
}

/** Triangular tailor's chalk icon. */
export function ChalkIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M12 4 L20 18.5 H4 Z" fill="var(--chalk)" fillOpacity="0.22" stroke="var(--chalk)" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M8.5 14.5 H15.5" stroke="var(--chalk)" strokeWidth="1.1" strokeDasharray="2 2" />
    </svg>
  );
}

/** Thread spool icon for ledger rows. */
export function SpoolIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="6" y="4" width="12" height="2.8" rx="1" fill="var(--brass)" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.25" />
      <rect x="6" y="17.2" width="12" height="2.8" rx="1" fill="var(--brass)" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.25" />
      <rect x="7.8" y="6.8" width="8.4" height="10.4" fill="var(--primary)" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.25" />
      <path d="M8 9.5 H16 M8 12 H16 M8 14.5 H16" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

/** Spool-clock icon for turnaround days. */
export function SpoolClockIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="12" cy="12" r="8.25" fill="var(--tape)" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.25" />
      <path d="M12 7.5 V12 L15 14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.5 3.2 H16.5 M7.5 20.8 H16.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

/** Pattern notch triangle marker. */
export function NotchIcon({ className = 'h-3 w-3', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M1.5 2 L10.5 6 L1.5 10 Z" fill="var(--brass)" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}
