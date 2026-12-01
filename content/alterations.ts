/**
 * Core alterations price list and turnaround data.
 * Edit prices, turnaround days, rush options, and availability here.
 */

export type PatternMotif = 'bodice' | 'skirt-panel' | 'jacket-sleeve' | 'hanger';

export type AlterationCategoryId = 'bridal' | 'formal' | 'suiting' | 'finishing';

export interface AlterationCategory {
  /** Stable URL-safe identifier used for anchors and item references. */
  id: AlterationCategoryId;
  /** Visible heading for the category pattern sheet. */
  name: string;
  /** Pattern-piece artwork displayed on the sheet and page head. */
  motif: PatternMotif;
}

export interface AlterationItem {
  /** Stable kebab-case identifier. */
  id: string;
  /** Category ID matching an entry in `alterationCategories`. */
  category: AlterationCategoryId;
  /** Visible alteration name. */
  name: string;
  /** One-sentence description of what the alteration covers. */
  description: string;
  /** Starting guide price in whole AUD dollars. */
  priceFrom: number;
  /** Upper guide price in whole AUD dollars; omit for a fixed guide price. */
  priceTo?: number;
  /** Standard turnaround in working days (1–60). */
  turnaroundDays: number;
  /** Faster rush turnaround in working days; omit when rush is not offered. */
  rushDays?: number;
  /** Usual number of fittings required (0–4). */
  fittings: number;
  /** Whether the workroom is currently accepting this alteration. */
  available: boolean;
  /** Required when `available` is false; explains why and when it returns. */
  availabilityNote?: string;
  /** Featured on the Home swing-tag rail and turnaround tape (only available items). */
  featured: boolean;
}

/** Single source of truth for the rush surcharge percentage. */
export const rushSurchargePercent = 40;

export const alterationCategories: readonly AlterationCategory[] = [
  { id: 'bridal', name: 'Bridal gowns', motif: 'bodice' },
  { id: 'formal', name: 'Bridesmaids & formal dresses', motif: 'skirt-panel' },
  { id: 'suiting', name: 'Suits & tuxedos', motif: 'jacket-sleeve' },
  { id: 'finishing', name: 'Pressing & finishing', motif: 'hanger' },
];

export const alterations: readonly AlterationItem[] = [
  {
    id: 'bridal-hem-layered',
    category: 'bridal',
    name: 'Layered gown hem',
    description: 'Hem every layer, re-setting lace, tulle or horsehair edges by hand.',
    priceFrom: 180,
    priceTo: 420,
    turnaroundDays: 15,
    fittings: 2,
    available: true,
    featured: true,
  },
  {
    id: 'bridal-take-in',
    category: 'bridal',
    name: 'Take in the bodice',
    description: 'Take in at the side seams and re-fit the lining and boning.',
    priceFrom: 140,
    priceTo: 280,
    turnaroundDays: 10,
    rushDays: 5,
    fittings: 2,
    available: true,
    featured: true,
  },
  {
    id: 'bridal-bustle',
    category: 'bridal',
    name: 'Bustle',
    description: 'French or ballroom bustle with ribbon loops and a lesson for your helper.',
    priceFrom: 90,
    priceTo: 220,
    turnaroundDays: 7,
    rushDays: 3,
    fittings: 1,
    available: true,
    featured: true,
  },
  {
    id: 'bridal-straps',
    category: 'bridal',
    name: 'Straps & sleeves',
    description: 'Add, shorten or reshape straps, or set in sheer sleeves.',
    priceFrom: 80,
    priceTo: 260,
    turnaroundDays: 10,
    rushDays: 5,
    fittings: 2,
    available: true,
    featured: false,
  },
  {
    id: 'bridal-cups',
    category: 'bridal',
    name: 'Sew-in cups',
    description: 'Sew bra cups into the bodice lining.',
    priceFrom: 45,
    priceTo: 60,
    turnaroundDays: 3,
    rushDays: 1,
    fittings: 1,
    available: true,
    featured: false,
  },
  {
    id: 'bridal-veil',
    category: 'bridal',
    name: 'Veil shorten & re-edge',
    description: 'Shorten a veil and finish it with a rolled or lace edge.',
    priceFrom: 60,
    priceTo: 140,
    turnaroundDays: 7,
    rushDays: 3,
    fittings: 0,
    available: true,
    featured: false,
  },
  {
    id: 'bridal-restyle',
    category: 'bridal',
    name: 'Gown restyle',
    description: 'Redesign a neckline or sleeves, or rework an heirloom gown.',
    priceFrom: 350,
    priceTo: 900,
    turnaroundDays: 30,
    fittings: 3,
    available: false,
    availabilityNote: 'Restyles are currently closed until March.',
    featured: false,
  },
  {
    id: 'formal-hem',
    category: 'formal',
    name: 'Formal dress hem',
    description: 'Hem a single-layer or lined formal dress.',
    priceFrom: 55,
    priceTo: 110,
    turnaroundDays: 5,
    rushDays: 2,
    fittings: 1,
    available: true,
    featured: true,
  },
  {
    id: 'formal-take-in',
    category: 'formal',
    name: 'Take in a formal dress',
    description: 'Take in the side seams, with zip and lining adjusted.',
    priceFrom: 65,
    priceTo: 140,
    turnaroundDays: 7,
    rushDays: 3,
    fittings: 1,
    available: true,
    featured: false,
  },
  {
    id: 'formal-let-out',
    category: 'formal',
    name: 'Let out a formal dress',
    description: 'Let out where the seam allowance allows; we check at pinning.',
    priceFrom: 70,
    priceTo: 150,
    turnaroundDays: 7,
    rushDays: 3,
    fittings: 1,
    available: true,
    featured: false,
  },
  {
    id: 'suit-trouser-hem',
    category: 'suiting',
    name: 'Trouser hem',
    description: 'Plain or cuffed hem, with the break set to your shoes.',
    priceFrom: 30,
    priceTo: 45,
    turnaroundDays: 3,
    rushDays: 1,
    fittings: 1,
    available: true,
    featured: true,
  },
  {
    id: 'suit-sleeves',
    category: 'suiting',
    name: 'Jacket sleeves',
    description: 'Shorten or lengthen sleeves; working cuffs cost more.',
    priceFrom: 50,
    priceTo: 140,
    turnaroundDays: 5,
    rushDays: 2,
    fittings: 1,
    available: true,
    featured: true,
  },
  {
    id: 'suit-waist',
    category: 'suiting',
    name: 'Jacket waist',
    description: 'Suppress the jacket waist through the back and side seams.',
    priceFrom: 70,
    priceTo: 120,
    turnaroundDays: 5,
    rushDays: 2,
    fittings: 1,
    available: true,
    featured: false,
  },
  {
    id: 'suit-trouser-waist',
    category: 'suiting',
    name: 'Trouser waist & seat',
    description: 'Take in or let out the waist and seat.',
    priceFrom: 40,
    priceTo: 70,
    turnaroundDays: 4,
    rushDays: 2,
    fittings: 1,
    available: true,
    featured: false,
  },
  {
    id: 'finish-gown-press',
    category: 'finishing',
    name: 'Gown press & steam',
    description: 'Steam and hand-press a gown, then bag it for the day.',
    priceFrom: 70,
    priceTo: 120,
    turnaroundDays: 2,
    rushDays: 1,
    fittings: 0,
    available: true,
    featured: false,
  },
  {
    id: 'finish-suit-press',
    category: 'finishing',
    name: 'Suit press',
    description: 'Press a two- or three-piece suit.',
    priceFrom: 35,
    turnaroundDays: 1,
    fittings: 0,
    available: true,
    featured: false,
  },
  {
    id: 'finish-buttons',
    category: 'finishing',
    name: 'Buttons & loops',
    description: 'Replace buttons, or rebuild a row of rouleau loops.',
    priceFrom: 25,
    priceTo: 80,
    turnaroundDays: 3,
    rushDays: 1,
    fittings: 0,
    available: true,
    featured: false,
  },
];

const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Format an alteration's guide price range in whole AUD dollars. */
export function formatGuidePrice(item: Pick<AlterationItem, 'priceFrom' | 'priceTo'>): string {
  return item.priceTo !== undefined ? `$${item.priceFrom}–$${item.priceTo}` : `$${item.priceFrom}`;
}

/** Return featured, available alterations for Home. */
export function featuredAlterations(items: readonly AlterationItem[] = alterations): AlterationItem[] {
  return items.filter((item) => item.featured && item.available);
}

/** Validate categories, items and rush surcharge with item-specific errors. */
export function validateAlterations(
  categories: readonly AlterationCategory[] = alterationCategories,
  items: readonly AlterationItem[] = alterations,
  surcharge: number = rushSurchargePercent,
): void {
  if (!Number.isInteger(surcharge) || surcharge < 0 || surcharge > 200) {
    throw new Error(`rushSurchargePercent: must be an integer between 0 and 200 (got ${surcharge})`);
  }

  const categoryIds = new Set<string>();
  for (const cat of categories) {
    if (!KEBAB_CASE.test(cat.id)) throw new Error(`category ${cat.id}: ID must be kebab-case`);
    if (categoryIds.has(cat.id)) throw new Error(`category ${cat.id}: duplicate category ID`);
    if (!cat.name.trim()) throw new Error(`category ${cat.id}: name is required`);
    categoryIds.add(cat.id);
  }

  const seenIds = new Set<string>();
  let featuredCount = 0;

  for (const item of items) {
    const label = item.id || '(missing id)';
    if (!KEBAB_CASE.test(item.id)) {
      throw new Error(`alteration ${label}: ID must be kebab-case`);
    }
    if (seenIds.has(item.id)) {
      throw new Error(`alteration ${item.id}: duplicate ID`);
    }
    seenIds.add(item.id);

    if (!categoryIds.has(item.category)) {
      throw new Error(`alteration ${item.id}: unknown category "${item.category}"`);
    }
    if (!item.name.trim()) {
      throw new Error(`alteration ${item.id}: name is required`);
    }
    if (!item.description.trim()) {
      throw new Error(`alteration ${item.id}: description is required`);
    }
    if (!Number.isInteger(item.priceFrom) || item.priceFrom <= 0) {
      throw new Error(`alteration ${item.id}: priceFrom must be a positive integer`);
    }
    if (item.priceTo !== undefined) {
      if (!Number.isInteger(item.priceTo) || item.priceTo < item.priceFrom || item.priceTo > 2000) {
        throw new Error(`alteration ${item.id}: priceTo must be an integer between priceFrom (${item.priceFrom}) and 2000`);
      }
    }
    if (!Number.isInteger(item.turnaroundDays) || item.turnaroundDays < 1 || item.turnaroundDays > 60) {
      throw new Error(`alteration ${item.id}: turnaroundDays must be an integer between 1 and 60`);
    }
    if (item.rushDays !== undefined) {
      if (!Number.isInteger(item.rushDays) || item.rushDays < 1 || item.rushDays >= item.turnaroundDays) {
        throw new Error(`alteration ${item.id}: rushDays must be a positive integer less than turnaroundDays (${item.turnaroundDays})`);
      }
    }
    if (!Number.isInteger(item.fittings) || item.fittings < 0 || item.fittings > 4) {
      throw new Error(`alteration ${item.id}: fittings must be an integer between 0 and 4`);
    }
    if (!item.available && !item.availabilityNote?.trim()) {
      throw new Error(`alteration ${item.id}: unavailable items require an availabilityNote`);
    }
    if (item.featured) {
      if (!item.available) {
        throw new Error(`alteration ${item.id}: unavailable item cannot be featured`);
      }
      featuredCount += 1;
    }
  }

  if (featuredCount < 4 || featuredCount > 8) {
    throw new Error(`alterations: expected 4–8 featured available items, found ${featuredCount}`);
  }
}
