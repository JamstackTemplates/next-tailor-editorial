import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

/** Homepage hero headline. */
export const headline: string = "Made to fit the day you've planned.";
/** Public contact email address (always visible on Contact and in the footer). */
export const publicEmail = "fittings@hemandhush.example";
/** Public phone number; leave blank to hide all phone rows. */
export const publicPhone: string = "(03) 5550 1846";
/** Workroom street address; leave blank to hide the address and location note. */
export const workroomAddress: string = "Shop 14, The Block Arcade, 282 Collins Street, Melbourne, VIC, 3000, AU";
/** Compact weekly opening schedule; leave blank to hide hours and open-now chip. */
export const openingSchedule: string = "Tu-We 10:00–18:00; Th 10:00–20:00 (late fittings); Fr 10:00–18:00; Sa 09:00–15:00";

/**
 * Shared business details for the atelier.
 * The display name lives in `site.config.json` so renaming updates every surface once.
 */
export interface Business {
  /** Public contact email address (always visible on Contact and in the footer). */
  email: string;
  /** Public phone number; leave blank to hide all phone rows. */
  phone: string;
  /** Workroom street address; leave blank to hide the address and location note. */
  address: string;
  /** Weekly opening hours (same-day intervals only). Leave empty to hide hours and open-now chip. */
  hours: OpeningHours[];
  /** Note shown beneath the opening hours ledger. */
  hoursNote: string;
  /** ISO 4217 currency code for guide prices. */
  currency: 'AUD';
  /** Contact page copy; the hosted Jamstacks form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Plain-text introduction; explains that an appointment is agreed only after reply. */
    introduction: string;
    /** Checklist of details to mention in the enquiry message. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  email: publicEmail,
  phone: publicPhone,
  address: workroomAddress,
  hours: parseOpeningHours(openingSchedule),
  hoursNote: 'Drop-offs and collections are welcome during opening hours, and fittings are by appointment.',
  currency: 'AUD',
  enquiries: {
    title: 'Enquire about a fitting',
    introduction:
      "Tell us about your garment and your date. We'll reply with suggested fitting times, and an appointment is only confirmed once we've replied with a time.",
    usefulToInclude: [
      'Your event date',
      'The garment(s), and where they were bought',
      'The alterations you think you need',
      'The days and times that suit you for fittings',
      'How many people in your party need alterations',
    ],
  },
};
