'use client';

import { useEffect, useState } from 'react';
import { rushSurchargePercent } from '../content/alterations';
import {
  formatWeeksWindow,
  plannerThresholds,
  weddingStages,
} from '../content/fittings';
import { buildFittingPlan } from '../lib/planner';
import { site } from '../lib/site';
import { PinIcon } from './art/icons';
import { SiteLink } from './site-link';

/**
 * Interactive fitting-date planner styled as a carbon-copy work docket.
 * Without JavaScript, the static weeks-before table is shown and the date input stays hidden.
 */
export function FittingPlanner() {
  const [hydrated, setHydrated] = useState(false);
  const [eventDate, setEventDate] = useState('');

  useEffect(() => {
    setHydrated(true);
  }, []);

  const plan = hydrated && eventDate ? buildFittingPlan(eventDate, site.timeZone || 'Australia/Melbourne') : null;

  return (
    <div className="docket-card overflow-hidden">
      {/* Docket header stub */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper/65 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <PinIcon className="h-4 w-4 text-ink" />
          <span className="font-mono text-xs tracking-[0.16em] text-ink uppercase">
            Work docket · fitting schedule
          </span>
        </div>
        <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
          Suggested dates to mention in your enquiry
        </span>
      </div>

      {/* Interactive date picker (hidden without JS) */}
      {hydrated ? (
        <div className="px-6 pt-6 pb-5">
          <label htmlFor="event-date-input" className="block font-display text-xl text-ink">
            When is your wedding or event?
          </label>
          <p className="mt-1.5 text-sm text-muted">
            Pick your date to see suggested fitting windows worked back in Melbourne time.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <input
              id="event-date-input"
              type="date"
              value={eventDate}
              onChange={(event) => setEventDate(event.target.value)}
              className="min-h-11 border border-line bg-paper px-3.5 py-2 font-mono text-sm text-ink focus:border-chalk"
            />
            {eventDate ? (
              <button
                type="button"
                onClick={() => setEventDate('')}
                className="font-mono text-xs tracking-[0.14em] text-muted uppercase underline underline-offset-4 hover:text-primary"
              >
                Clear date
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Perforated divider */}
      <div className="docket-perforation px-6 py-6">
        {/* Live results region */}
        <div aria-live="polite" aria-atomic="true">
          {plan ? (
            plan.status === 'past' ? (
              <div className="border-l-2 border-primary bg-paper/70 px-4 py-3 text-sm text-ink">
                <p className="font-medium">That date has already passed.</p>
                <p className="mt-1 text-muted">
                  Choose a future date to see suggested fitting windows to mention in your enquiry.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                  <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                    Event date: <strong className="text-ink">{plan.eventDateLabel}</strong>
                  </p>
                  <p className="font-mono text-xs tracking-[0.14em] text-chalk uppercase">
                    {Math.floor(plan.weeksUntilEvent)} weeks away
                  </p>
                </div>

                {plan.status === 'too-soon' ? (
                  <div className="mb-5 border border-primary/50 bg-primary/10 px-4 py-3.5 text-sm text-ink">
                    <p className="font-medium">
                      Your date is less than {plannerThresholds.minimumWeeks} weeks away — please email us before you visit.
                    </p>
                    <p className="mt-1 text-muted">
                      Short-notice alterations depend on the workroom&apos;s current queue and may carry our{' '}
                      {rushSurchargePercent}% rush surcharge where rush is offered.
                    </p>
                  </div>
                ) : plan.status === 'rush' ? (
                  <div className="mb-5 border border-brass bg-tape/20 px-4 py-3.5 text-sm text-ink">
                    <p className="font-medium">
                      Less than {plannerThresholds.latestStandardWeeks} weeks to go — ask about rush turnaround.
                    </p>
                    <p className="mt-1 text-muted">
                      Some fitting stages will be combined, and rush items carry a {rushSurchargePercent}% surcharge depending on the current queue.
                    </p>
                  </div>
                ) : null}

                <ol className="divide-y divide-dashed border-y border-line">
                  {plan.stages.map((stage, idx) => (
                    <li
                      key={stage.id}
                      className="grid gap-2 py-4 sm:grid-cols-[2.25rem_1fr_auto] sm:items-baseline"
                    >
                      <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                      <div>
                        <p className="font-display text-lg text-ink">{stage.name}</p>
                        <p className="mt-0.5 text-sm text-muted">{stage.whatHappens}</p>
                      </div>
                      <div className="sm:text-right">
                        <p className="font-mono text-sm text-ink">{stage.windowText}</p>
                        <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
                          {stage.durationMinutes} min{stage.alreadyPassed ? ' · start soon' : ''}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs italic text-muted">
                    These are suggested dates to mention in your enquiry, not held appointments.
                  </p>
                  <SiteLink href="/contact/" className="button">
                    Enquire about a fitting
                  </SiteLink>
                </div>
              </div>
            )
          ) : (
            /* Static fallback table (always rendered without JS, or before a date is picked) */
            <div>
              <p className="mb-3 font-mono text-xs tracking-[0.14em] text-muted uppercase">
                Standard wedding countdown
              </p>
              <ol className="divide-y divide-dashed border-y border-line">
                {weddingStages.map((stage, idx) => (
                  <li
                    key={stage.id}
                    className="grid gap-2 py-3.5 sm:grid-cols-[2.25rem_1fr_auto] sm:items-baseline"
                  >
                    <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                    <div>
                      <p className="font-display text-lg text-ink">{stage.name}</p>
                      <p className="mt-0.5 text-sm text-muted">{stage.whatHappens}</p>
                    </div>
                    <div className="sm:text-right">
                      <p className="font-mono text-sm text-ink">{formatWeeksWindow(stage)} before</p>
                      <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
                        {stage.durationMinutes} min
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
