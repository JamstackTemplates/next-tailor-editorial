import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildFittingPlan } from '../lib/planner.ts';

const MELB = 'Australia/Melbourne';

test('date 16 weeks out returns standard status with all stages in the future', () => {
  // Today: 2026-05-01 in Melbourne (AEST UTC+10)
  const now = new Date('2026-05-01T02:00:00Z');
  // 16 weeks = 112 days after 2026-05-01 -> 2026-08-21
  const plan = buildFittingPlan('2026-08-21', MELB, now);
  assert.ok(plan);
  assert.equal(plan.status, 'standard');
  assert.equal(plan.daysUntilEvent, 112);
  assert.equal(plan.stages.length, 4);
  for (const stage of plan.stages) {
    assert.equal(stage.alreadyPassed, false, `${stage.id} should be in the future`);
  }
  // Consultation is 12–10 weeks (84–70 days) before 2026-08-21 -> 2026-05-29 to 2026-06-12
  assert.equal(plan.stages[0].fromIso, '2026-05-29');
  assert.equal(plan.stages[0].toIso, '2026-06-12');
});

test('date 6 weeks out returns rush status', () => {
  const now = new Date('2026-05-01T02:00:00Z');
  // 42 days after 2026-05-01 -> 2026-06-12
  const plan = buildFittingPlan('2026-06-12', MELB, now);
  assert.ok(plan);
  assert.equal(plan.status, 'rush');
  assert.equal(plan.daysUntilEvent, 42);
});

test('date 2 weeks out returns too-soon status', () => {
  const now = new Date('2026-05-01T02:00:00Z');
  // 14 days after 2026-05-01 -> 2026-05-15
  const plan = buildFittingPlan('2026-05-15', MELB, now);
  assert.ok(plan);
  assert.equal(plan.status, 'too-soon');
  assert.equal(plan.daysUntilEvent, 14);
});

test('past date returns past validation status with no stages', () => {
  const now = new Date('2026-05-01T02:00:00Z');
  const plan = buildFittingPlan('2026-04-30', MELB, now);
  assert.ok(plan);
  assert.equal(plan.status, 'past');
  assert.deepEqual(plan.stages, []);
});

test('dates crossing Melbourne April and October DST changes never shift by a day', () => {
  // Event on 2026-05-10 (crosses April 5 DST end going backwards 12 weeks to 2026-02-15)
  const nowFeb = new Date('2026-01-10T02:00:00Z');
  const aprilPlan = buildFittingPlan('2026-05-10', MELB, nowFeb);
  assert.ok(aprilPlan);
  // 12 weeks (84 days) before 2026-05-10 is exactly 2026-02-15; 10 weeks (70 days) is 2026-03-01
  assert.equal(aprilPlan.stages[0].fromIso, '2026-02-15');
  assert.equal(aprilPlan.stages[0].toIso, '2026-03-01');
  // 6 weeks (42 days) before 2026-05-10 is 2026-03-29; 4 weeks (28 days) is 2026-04-12 (straddles April 5!)
  assert.equal(aprilPlan.stages[1].fromIso, '2026-03-29');
  assert.equal(aprilPlan.stages[1].toIso, '2026-04-12');
  assert.equal(aprilPlan.stages[1].windowText, 'between 29 Mar and 12 Apr');

  // Event on 2026-11-08 (crosses October 4 DST start going backwards)
  const nowJul = new Date('2026-07-01T02:00:00Z');
  const octPlan = buildFittingPlan('2026-11-08', MELB, nowJul);
  assert.ok(octPlan);
  // 6 weeks (42 days) before 2026-11-08 is 2026-09-27; 4 weeks (28 days) is 2026-10-11 (straddles Oct 4!)
  assert.equal(octPlan.stages[1].fromIso, '2026-09-27');
  assert.equal(octPlan.stages[1].toIso, '2026-10-11');
  assert.equal(octPlan.stages[1].windowText, 'between 27 Sept and 11 Oct');
});
