/** Weekly opening-hours model. Time zone stays in site.config.json. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS[number];

const SHORT_DAY: Record<Day, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

export interface OpeningHours {
  /** Every weekday occurs exactly once when hours are provided. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
  /** Optional short label for special hours such as "late fittings". */
  note?: string;
}

const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
const toMinutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

/**
 * Parse a compact weekly schedule such as
 * `"Tu-We 10:00–18:00; Th 10:00–20:00 (late fittings); Fr 10:00–18:00; Sa 09:00–15:00"`.
 * Returns an empty array when the schedule is blank.
 */
export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule.trim()) return [];
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const hours: OpeningHours[] = DAYS.map((day) => ({ day }));
  for (const rawEntry of schedule.split(';')) {
    const entry = rawEntry.trim();
    if (!entry) continue;
    const match = /^([A-Za-z]{2})(?:-([A-Za-z]{2}))? (\d{2}:\d{2})[–-](\d{2}:\d{2})(?: \(([^)]+)\))?$/.exec(entry);
    if (!match) throw new Error(`Invalid opening hours: ${entry}`);
    const [, start, end, opens, closes, note] = match;
    const first = days.indexOf(start);
    const last = days.indexOf(end ?? start);
    if (first < 0 || last < first) throw new Error(`Invalid opening days: ${entry}`);
    for (let day = first; day <= last; day++) {
      if (hours[day].opens) throw new Error(`Opening hours repeat ${hours[day].day}`);
      hours[day] = note ? { day: hours[day].day, opens, closes, note } : { day: hours[day].day, opens, closes };
    }
  }
  validateHours(hours);
  return hours;
}

/** Format 24-hour HH:MM into 12-hour clock text, e.g. "6:00 pm" or "10:00 am". */
export function formatClock12(value: string): string {
  const hour24 = Number(value.slice(0, 2));
  const min = value.slice(3, 5);
  const period = hour24 >= 12 ? 'pm' : 'am';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${min} ${period}`;
}

export function validateHours(hours: readonly OpeningHours[]): void {
  if (hours.length === 0) return;
  for (const day of DAYS) {
    const matches = hours.filter((entry) => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !clock.test(opens) || !clock.test(closes) || toMinutes(opens) >= toMinutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');
}

export interface OpeningStatus {
  open: boolean;
  label: string;
}

/** Browser callers supply the clock; build/static views never compute current availability. */
export function openingStatus(hours: readonly OpeningHours[], timeZone: string, now = new Date()): OpeningStatus {
  const fallback: OpeningStatus = { open: false, label: 'See opening hours' };
  if (!timeZone || hours.length === 0) return fallback;
  validateHours(hours);

  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(now);
  } catch {
    return fallback;
  }

  const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? '';
  const index = DAYS.indexOf(part('weekday') as Day);
  if (index < 0) return fallback;

  const current = Number(part('hour')) * 60 + Number(part('minute'));
  const today = hours.find((entry) => entry.day === DAYS[index])!;

  if (today.opens && today.closes && current >= toMinutes(today.opens) && current < toMinutes(today.closes)) {
    const closes = formatClock12(today.closes);
    if (today.note && /late/i.test(today.note)) {
      return { open: true, label: `Late fittings tonight until ${closes}` };
    }
    return { open: true, label: `Open now · closes ${closes}` };
  }

  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(index + offset) % 7];
    const entry = hours.find((value) => value.day === day)!;
    if (entry.opens && (offset > 0 || current < toMinutes(entry.opens))) {
      const when = offset === 0 ? 'today' : SHORT_DAY[day];
      return { open: false, label: `Closed · opens ${when} ${formatClock12(entry.opens)}` };
    }
  }

  return { open: false, label: 'Closed · see opening hours' };
}

export function openingLabel(hours: readonly OpeningHours[], timeZone: string, now = new Date()): string {
  return openingStatus(hours, timeZone, now).label;
}
