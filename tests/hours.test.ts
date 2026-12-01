import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business } from '../content/business.ts';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const MELB = 'Australia/Melbourne';
const melbHours = parseOpeningHours('Tu-We 10:00–18:00; Th 10:00–20:00 (late fittings); Fr 10:00–18:00; Sa 09:00–15:00');
const at = (isoUtc: string, zone = MELB) => openingLabel(melbHours, zone, new Date(isoUtc));

test('configured business hours form a valid schedule when supplied', () => {
  assert.doesNotThrow(() => validateHours(business.hours));
  assert.deepEqual(parseOpeningHours(''), []);
});

test('Tuesday open/close boundaries in Australia/Melbourne (AEST UTC+10 in July)', () => {
  // 2026-07-14 is Tuesday in AEST (UTC+10)
  assert.equal(at('2026-07-13T23:59:00Z'), 'Closed · opens today 10:00 am'); // Tue 09:59
  assert.equal(at('2026-07-14T00:00:00Z'), 'Open now · closes 6:00 pm'); // Tue 10:00
  assert.equal(at('2026-07-14T07:59:00Z'), 'Open now · closes 6:00 pm'); // Tue 17:59
  assert.equal(at('2026-07-14T08:00:00Z'), 'Closed · opens Wed 10:00 am'); // Tue 18:00
});

test('Thursday late fittings close at 20:00', () => {
  // 2026-07-16 is Thursday in AEST (UTC+10)
  assert.equal(at('2026-07-16T09:59:00Z'), 'Late fittings tonight until 8:00 pm'); // Thu 19:59
  assert.equal(at('2026-07-16T10:00:00Z'), 'Closed · opens Fri 10:00 am'); // Thu 20:00
});

test('Saturday closes at 15:00; Sunday and Monday are closed until Tuesday 10:00 am', () => {
  // 2026-07-18 is Saturday in AEST (UTC+10)
  assert.equal(at('2026-07-18T04:59:00Z'), 'Open now · closes 3:00 pm'); // Sat 14:59
  assert.equal(at('2026-07-18T05:00:00Z'), 'Closed · opens Tue 10:00 am'); // Sat 15:00
  // Sunday 2026-07-19 12:00 AEST
  assert.equal(at('2026-07-19T02:00:00Z'), 'Closed · opens Tue 10:00 am');
  // Monday 2026-07-20 12:00 AEST
  assert.equal(at('2026-07-20T02:00:00Z'), 'Closed · opens Tue 10:00 am');
});

test('Melbourne DST transition weekends preserve local opening and closing times', () => {
  // First Sunday of April 2026 is April 5 (AEDT UTC+11 -> AEST UTC+10 at 03:00 local)
  // Saturday 2026-04-04 09:00 AEDT = 2026-04-03T22:00:00Z
  assert.equal(at('2026-04-03T21:59:00Z'), 'Closed · opens today 9:00 am');
  assert.equal(at('2026-04-03T22:00:00Z'), 'Open now · closes 3:00 pm');
  // Tuesday after April DST: 2026-04-07 10:00 AEST = 2026-04-07T00:00:00Z
  assert.equal(at('2026-04-06T23:59:00Z'), 'Closed · opens today 10:00 am');
  assert.equal(at('2026-04-07T00:00:00Z'), 'Open now · closes 6:00 pm');

  // First Sunday of October 2026 is October 4 (AEST UTC+10 -> AEDT UTC+11 at 02:00 local)
  // Saturday 2026-10-03 14:59 AEST = 2026-10-03T04:59:00Z
  assert.equal(at('2026-10-03T04:59:00Z'), 'Open now · closes 3:00 pm');
  assert.equal(at('2026-10-03T05:00:00Z'), 'Closed · opens Tue 10:00 am');
  // Tuesday after October DST: 2026-10-06 10:00 AEDT = 2026-10-05T23:00:00Z
  assert.equal(at('2026-10-05T22:59:00Z'), 'Closed · opens today 10:00 am');
  assert.equal(at('2026-10-05T23:00:00Z'), 'Open now · closes 6:00 pm');
});

test('missing/invalid zones and empty hours stay neutral', () => {
  assert.equal(at('2026-07-14T00:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-07-14T00:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(openingLabel([], MELB, new Date('2026-07-14T00:00:00Z')), 'See opening hours');
  assert.equal(openingLabel(DAYS.map((day) => ({ day })), MELB), 'Closed · see opening hours');
});

test('invalid, incomplete or overnight intervals fail validation and name the weekday', () => {
  assert.doesNotThrow(() => validateHours(business.hours));
  const sample: OpeningHours[] = DAYS.map((day) => ({ day, opens: '10:00', closes: '18:00' }));
  for (const opens of ['24:00', '9:00', '18:00', '20:00']) {
    assert.throws(
      () => validateHours(sample.map((x) => (x.day === 'Tuesday' ? { ...x, opens } : x))),
      /Tuesday/,
    );
  }
  assert.throws(() => validateHours(sample.slice(1)), /Monday/);
  assert.throws(
    () => validateHours(sample.map((x) => (x.day === 'Thursday' ? { ...x, closes: undefined } : x))),
    /Thursday/,
  );
});
