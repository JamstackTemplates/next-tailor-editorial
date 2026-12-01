/**
 * Fitting stages, timing thresholds, and preparation checklist.
 * Used by Home, Fittings, and the browser fitting-date planner.
 */

export interface FittingStage {
  /** Stable kebab-case identifier. */
  id: string;
  /** Visible stage title. */
  name: string;
  /** Start of the window, measured in weeks before the event date. */
  weeksBeforeFrom: number;
  /** End of the window, measured in weeks before the event date. */
  weeksBeforeTo: number;
  /** Typical appointment length in minutes. */
  durationMinutes: number;
  /** One-sentence summary of what happens at this fitting. */
  whatHappens: string;
}

export interface PlannerThresholds {
  /** Dates closer than this many weeks trigger the rush note. */
  latestStandardWeeks: number;
  /** Dates closer than this many weeks ask the visitor to email first. */
  minimumWeeks: number;
}

export const weddingStages: readonly FittingStage[] = [
  {
    id: 'consultation',
    name: 'Consultation & pinning',
    weeksBeforeFrom: 12,
    weeksBeforeTo: 10,
    durationMinutes: 45,
    whatHappens: 'We pin the gown on you and give you a written quote.',
  },
  {
    id: 'second-fitting',
    name: 'Second fitting',
    weeksBeforeFrom: 6,
    weeksBeforeTo: 4,
    durationMinutes: 30,
    whatHappens: 'We check the take-ins and the hem with your shoes on.',
  },
  {
    id: 'final-fitting',
    name: 'Final fitting',
    weeksBeforeFrom: 3,
    weeksBeforeTo: 2,
    durationMinutes: 30,
    whatHappens: 'A last check, and a bustle lesson for your helper.',
  },
  {
    id: 'collection',
    name: 'Collection',
    weeksBeforeFrom: 1,
    weeksBeforeTo: 0.5,
    durationMinutes: 15,
    whatHappens: 'Pressed, bagged and ready to go.',
  },
];

export const plannerThresholds: PlannerThresholds = {
  latestStandardWeeks: 8,
  minimumWeeks: 3,
};

export const suitStage: FittingStage = {
  id: 'suit-fitting',
  name: 'Suit & wedding-party fitting',
  weeksBeforeFrom: 3,
  weeksBeforeTo: 2,
  durationMinutes: 30,
  whatHappens: 'One fitting 2 to 3 weeks out, with hem and sleeve breaks set to your shoes.',
};

export const whatToBring: readonly string[] = [
  "The shoes you'll wear on the day",
  "The undergarments you'll wear",
  'Any belt, sash or jewellery that sits on the gown',
  "The person who'll do your bustle on the day",
];

const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Format a stage's weeks-before window, e.g. "12–10 wks" or "1–0.5 wk". */
export function formatWeeksWindow(stage: Pick<FittingStage, 'weeksBeforeFrom' | 'weeksBeforeTo'>): string {
  const unit = stage.weeksBeforeFrom <= 1 ? 'wk' : 'wks';
  return `${stage.weeksBeforeFrom}–${stage.weeksBeforeTo} ${unit}`;
}

/** Validate fitting stages and planner thresholds. */
export function validateFittings(
  stages: readonly FittingStage[] = weddingStages,
  thresholds: PlannerThresholds = plannerThresholds,
): void {
  if (stages.length === 0) throw new Error('fittings: at least one wedding stage is required');

  const seen = new Set<string>();
  let previousTo = Infinity;

  for (const stage of stages) {
    const label = stage.id || '(missing id)';
    if (!KEBAB_CASE.test(stage.id)) throw new Error(`fitting stage ${label}: ID must be kebab-case`);
    if (seen.has(stage.id)) throw new Error(`fitting stage ${stage.id}: duplicate ID`);
    seen.add(stage.id);

    if (!stage.name.trim()) throw new Error(`fitting stage ${stage.id}: name is required`);
    if (!stage.whatHappens.trim()) throw new Error(`fitting stage ${stage.id}: whatHappens is required`);
    if (stage.durationMinutes <= 0) throw new Error(`fitting stage ${stage.id}: durationMinutes must be positive`);
    if (stage.weeksBeforeFrom < stage.weeksBeforeTo || stage.weeksBeforeTo <= 0) {
      throw new Error(`fitting stage ${stage.id}: weeksBeforeFrom must be >= weeksBeforeTo > 0`);
    }
    if (stage.weeksBeforeFrom >= previousTo) {
      throw new Error(`fitting stage ${stage.id}: windows must be ordered descending and non-overlapping`);
    }
    previousTo = stage.weeksBeforeTo;
  }

  if (thresholds.minimumWeeks <= 0 || thresholds.minimumWeeks >= thresholds.latestStandardWeeks) {
    throw new Error('fittings: plannerThresholds must satisfy 0 < minimumWeeks < latestStandardWeeks');
  }
}
