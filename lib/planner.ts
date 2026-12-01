import {
  plannerThresholds,
  weddingStages,
  type FittingStage,
  type PlannerThresholds,
} from '../content/fittings.ts';

export type PlanNoticeKind = 'standard' | 'rush' | 'too-soon' | 'past';

export interface PlannedStage {
  id: string;
  name: string;
  durationMinutes: number;
  whatHappens: string;
  /** ISO calendar date YYYY-MM-DD for the start of the suggested window. */
  fromIso: string;
  /** ISO calendar date YYYY-MM-DD for the end of the suggested window. */
  toIso: string;
  /** Human-readable range, e.g. "between 9 Jan and 23 Jan". */
  windowText: string;
  /** True when the start of the window is already in the past. */
  alreadyPassed: boolean;
}

export interface FittingPlan {
  status: PlanNoticeKind;
  eventDateIso: string;
  eventDateLabel: string;
  daysUntilEvent: number;
  weeksUntilEvent: number;
  stages: PlannedStage[];
}

interface CalendarDate {
  year: number;
  month: number;
  day: number;
}

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 86_400_000;

/** Parse YYYY-MM-DD strictly into a calendar date (no timezone shift). */
export function parseIsoDate(value: string): CalendarDate | null {
  const match = ISO_DATE.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

/** Return today's calendar date in the configured IANA time zone. */
export function todayInTimeZone(timeZone: string, now = new Date()): CalendarDate {
  const zone = timeZone || 'Australia/Melbourne';
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: zone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? '0');
  return { year: get('year'), month: get('month'), day: get('day') };
}

function toDayNumber(date: CalendarDate): number {
  return Math.floor(Date.UTC(date.year, date.month - 1, date.day) / MS_PER_DAY);
}

function addCalendarDays(date: CalendarDate, deltaDays: number): CalendarDate {
  const d = new Date(Date.UTC(date.year, date.month - 1, date.day + deltaDays));
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  };
}

function toIso(date: CalendarDate): string {
  const y = String(date.year).padStart(4, '0');
  const m = String(date.month).padStart(2, '0');
  const d = String(date.day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Format a calendar date using UTC noon so DST transitions in any local zone
 * can never shift the formatted calendar day.
 */
export function formatCalendarDate(date: CalendarDate, includeYear = false): string {
  const instant = new Date(Date.UTC(date.year, date.month - 1, date.day, 12, 0, 0));
  return new Intl.DateTimeFormat('en-AU', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
    ...(includeYear ? { year: 'numeric' } : {}),
  }).format(instant);
}

/**
 * Compute suggested fitting windows working back from an event date.
 * All arithmetic is pure calendar-day math, immune to DST transitions.
 */
export function buildFittingPlan(
  eventDateStr: string,
  timeZone: string,
  now = new Date(),
  stages: readonly FittingStage[] = weddingStages,
  thresholds: PlannerThresholds = plannerThresholds,
): FittingPlan | null {
  const eventDate = parseIsoDate(eventDateStr);
  if (!eventDate) return null;

  const today = todayInTimeZone(timeZone, now);
  const todayNum = toDayNumber(today);
  const eventNum = toDayNumber(eventDate);
  const daysUntilEvent = eventNum - todayNum;
  const weeksUntilEvent = daysUntilEvent / 7;

  const eventDateIso = toIso(eventDate);
  const eventDateLabel = formatCalendarDate(eventDate, true);

  if (daysUntilEvent < 0) {
    return {
      status: 'past',
      eventDateIso,
      eventDateLabel,
      daysUntilEvent,
      weeksUntilEvent,
      stages: [],
    };
  }

  const status: PlanNoticeKind =
    daysUntilEvent < thresholds.minimumWeeks * 7
      ? 'too-soon'
      : daysUntilEvent < thresholds.latestStandardWeeks * 7
        ? 'rush'
        : 'standard';

  const plannedStages: PlannedStage[] = stages.map((stage) => {
    const daysBeforeFrom = Math.round(stage.weeksBeforeFrom * 7);
    const daysBeforeTo = Math.round(stage.weeksBeforeTo * 7);
    const fromDate = addCalendarDays(eventDate, -daysBeforeFrom);
    const toDate = addCalendarDays(eventDate, -daysBeforeTo);
    const crossYear = fromDate.year !== toDate.year || fromDate.year !== today.year;
    const fromLabel = formatCalendarDate(fromDate, crossYear);
    const toLabel = formatCalendarDate(toDate, crossYear && toDate.year !== fromDate.year);

    return {
      id: stage.id,
      name: stage.name,
      durationMinutes: stage.durationMinutes,
      whatHappens: stage.whatHappens,
      fromIso: toIso(fromDate),
      toIso: toIso(toDate),
      windowText: `between ${fromLabel} and ${toLabel}`,
      alreadyPassed: toDayNumber(toDate) < todayNum,
    };
  });

  return {
    status,
    eventDateIso,
    eventDateLabel,
    daysUntilEvent,
    weeksUntilEvent,
    stages: plannedStages,
  };
}
