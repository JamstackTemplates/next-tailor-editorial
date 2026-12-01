import type { Metadata } from 'next';
import { ThreadRun } from '../../components/art/backdrops';
import { FittingBag } from '../../components/art/fitting-bag';
import { PinIcon } from '../../components/art/icons';
import { PatternPiece } from '../../components/art/pattern-piece';
import { TapeMeasure, type TapeBracket, type TapePin } from '../../components/art/tape-measure';
import { ClosingCta } from '../../components/closing-cta';
import { FittingPlanner } from '../../components/fitting-planner';
import { PageHead } from '../../components/page-head';
import { rushSurchargePercent } from '../../content/alterations';
import {
  formatWeeksWindow,
  plannerThresholds,
  suitStage,
  weddingStages,
  whatToBring,
} from '../../content/fittings';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Fittings & turnaround',
  description:
    'When to start wedding and formal wear fittings, what each fitting involves, turnaround working days and a fitting-date planner.',
  alternates: { canonical: absoluteUrl('/fittings/') },
};

export default function FittingsPage() {
  const fittingPins: TapePin[] = weddingStages.map((stage, idx) => ({
    id: stage.id,
    value: (stage.weeksBeforeFrom + stage.weeksBeforeTo) / 2,
    label: stage.name,
    sublabel: `${formatWeeksWindow(stage)} · ${stage.durationMinutes} min`,
    lane: idx === 1 ? 'bottom' : idx === 2 ? 'bottom' : 'top',
  }));

  const fittingBrackets: TapeBracket[] = weddingStages.map((stage) => ({
    id: `bracket-${stage.id}`,
    from: stage.weeksBeforeFrom,
    to: stage.weeksBeforeTo,
  }));

  return (
    <>
      <PageHead
        eyebrow="Fittings — the countdown"
        title="Fittings, counted back from the date"
        motif="skirt-panel"
      >
        <p>
          Bridal gowns usually take three fittings and a final collection spread across twelve weeks. Suits and formal dresses are much faster, needing just one fitting two to three weeks out.
        </p>
      </PageHead>

      {/* 1. The fitting tape — full-width 12→0 weeks countdown tape */}
      <section className="bg-paper py-16 md:py-22">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">The fitting tape</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.9rem)] text-ink">
              Twelve weeks back from your wedding day
            </h2>
            <p className="mt-3 text-base text-muted">
              Each chalk bracket marks the usual window for that appointment. Hover or focus any brass pin to read its stage.
            </p>
          </div>

          <TapeMeasure
            min={0}
            max={12}
            step={2}
            reverse
            unit="WKS"
            pins={fittingPins}
            brackets={fittingBrackets}
            zeroLabel="Your date"
            className="mt-8"
          />
        </div>
      </section>

      {/* 2. Plan your fitting dates — carbon-copy work docket */}
      <section className="pattern-paper edge-scallop edge-overlap z-[4] relative overflow-hidden pt-16 pb-24 md:pt-22 md:pb-30">
        <div className="lace-band" aria-hidden="true" />
        <div className="wrap relative">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Plan your fitting dates</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.9rem)] text-ink">
              Work out your fitting windows
            </h2>
            <p className="mt-3 text-base text-muted">
              Enter your event date to see suggested dates to mention in your enquiry.
            </p>
          </div>

          <div className="max-w-4xl">
            <FittingPlanner />
          </div>
        </div>
      </section>

      {/* 3. What to bring — FittingBag at left, tag-shaped checklist at right */}
      <section className="bg-paper pt-22 pb-16 md:pt-28 md:pb-22">
        <div className="wrap grid items-center gap-10 md:grid-cols-12">
          <div className="no-print md:col-span-5">
            <FittingBag className="mx-auto max-w-[320px] text-ink" />
          </div>

          <div className="md:col-span-7">
            <p className="eyebrow">What to bring</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.9rem)] text-ink">
              Pack the details that set the drape
            </h2>
            <p className="mt-3 max-w-xl text-base text-muted">
              Heel height and foundation garments change a hem by centimetres. Bring everything that will be worn under or over the dress from the first pinning onward.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {whatToBring.map((item, idx) => (
                <li
                  key={item}
                  className="tissue-sheet relative flex items-start gap-3 px-4 py-4"
                >
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brass bg-paper font-mono text-[11px] text-ink"
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </span>
                  <span className="text-sm leading-snug text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Suits and the wedding party — narrow editorial column with jacket-sleeve motif */}
      <section className="edge-torn edge-overlap z-[3] relative overflow-hidden bg-tissue pt-20 pb-20 md:pt-26 md:pb-28">
        <div className="selvedge absolute inset-x-0 top-0" aria-hidden="true" />
        <div
          className="no-print pointer-events-none absolute -right-10 bottom-0 text-ink/[0.12] md:right-10"
          aria-hidden="true"
        >
          <PatternPiece motif="jacket-sleeve" className="h-64 w-64 md:h-72 md:w-72" />
        </div>

        <div className="wrap relative z-10 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">Suits and the wedding party</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] text-ink">
              One fitting, two to three weeks out
            </h2>
            <p className="mt-4 text-base text-ink">
              {suitStage.whatHappens} Bring the dress shoes and shirt you will wear on the day so trouser breaks and jacket cuff show are pinned accurately.
            </p>
            <p className="mt-4 text-base text-muted">
              Wedding parties and groups should arrange drop-offs together so matching hems, jacket waists and sleeve lengths are pinned in the same session and ready for collection on the same day.
            </p>
          </div>

          <div className="flex flex-col justify-center md:col-span-5 md:items-end">
            <div className="border border-line bg-paper px-6 py-5 md:text-right">
              <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                {suitStage.name}
              </p>
              <p className="mt-2 font-mono text-4xl text-primary">
                {formatWeeksWindow(suitStage)}
              </p>
              <p className="mt-1 font-mono text-xs tracking-wider text-muted uppercase">
                before the day · {suitStage.durationMinutes} min
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Turnaround and rush — oversized numerals */}
      <section className="workroom-dark edge-pinked edge-pinked-lg edge-overlap relative overflow-hidden pt-22 pb-22 md:pt-28 md:pb-28">
        <ThreadRun className="hidden md:block right-0 bottom-4 left-0 h-24 w-full text-bag-muted opacity-40" />
        <div className="wrap relative grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-mono text-xs tracking-[0.16em] text-tape uppercase">
              Turnaround &amp; rush
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.9rem)] text-bag-ink">
              Bench days, stated plainly
            </h2>
            <p className="mt-4 text-base text-bag-muted">
              Rush turnaround depends on the workroom&apos;s current queue and is only offered on alterations that do not compromise hand-finishing.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 md:col-span-7">
            <div className="border border-bag-line bg-bag-surface p-5">
              <p className="font-mono text-5xl text-tape">3–15</p>
              <p className="mt-3 font-mono text-xs tracking-[0.14em] text-bag-ink uppercase">
                Standard working days
              </p>
              <p className="mt-1.5 text-sm text-bag-muted">
                Three days for trouser hems, up to fifteen for multi-layer bridal hems.
              </p>
            </div>

            <div className="border border-bag-line bg-bag-surface p-5">
              <p className="font-mono text-5xl text-tape">+{rushSurchargePercent}%</p>
              <p className="mt-3 font-mono text-xs tracking-[0.14em] text-bag-ink uppercase">
                Rush surcharge
              </p>
              <p className="mt-1.5 text-sm text-bag-muted">
                Applies only where rush turnaround is listed and queue space allows.
              </p>
            </div>

            <div className="border border-bag-line bg-bag-surface p-5">
              <p className="font-mono text-5xl text-tape">&lt;{plannerThresholds.latestStandardWeeks}w</p>
              <p className="mt-3 font-mono text-xs tracking-[0.14em] text-bag-ink uppercase">
                Short-notice window
              </p>
              <p className="mt-1.5 text-sm text-bag-muted">
                Under {plannerThresholds.latestStandardWeeks} weeks we combine stages; under {plannerThresholds.minimumWeeks} weeks, email first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Questions — <details> styled as folded tissue tabs */}
      <section className="pattern-paper pt-24 pb-16 md:pt-30 md:pb-22">
        <div className="wrap max-w-4xl">
          <p className="eyebrow">Questions</p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] text-ink">
            Common questions before your first fitting
          </h2>

          <div className="mt-8 space-y-3">
            <details className="tissue-sheet group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-display text-lg text-ink">
                <span>Can you alter a gown bought online or overseas?</span>
                <PinIcon className="h-4 w-4 shrink-0 text-ink/70 transition-transform group-open:rotate-45" />
              </summary>
              <div className="border-t border-dashed border-line px-6 py-4 text-sm leading-relaxed text-muted">
                Yes. We regularly work on gowns ordered online, vintage pieces and heirloom dresses. Bring the garment in as soon as it arrives so we can inspect the seam allowances and construction together.
              </div>
            </details>

            <details className="tissue-sheet group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-display text-lg text-ink">
                <span>Do you hand-sew lace and beaded hems?</span>
                <PinIcon className="h-4 w-4 shrink-0 text-ink/70 transition-transform group-open:rotate-45" />
              </summary>
              <div className="border-t border-dashed border-line px-6 py-4 text-sm leading-relaxed text-muted">
                Yes. Scalloped lace trims and beaded appliques are unpicked by hand, shortened cleanly underneath, and hand-stitched back along the new hem edge so the original border stays intact.
              </div>
            </details>

            <details className="tissue-sheet group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-display text-lg text-ink">
                <span>What if my weight or posture changes between fittings?</span>
                <PinIcon className="h-4 w-4 shrink-0 text-ink/70 transition-transform group-open:rotate-45" />
              </summary>
              <div className="border-t border-dashed border-line px-6 py-4 text-sm leading-relaxed text-muted">
                We leave generous interior seam allowances until the final fitting whenever the fabric permits, so small adjustments at the second or final check are straightforward.
              </div>
            </details>

            <details className="tissue-sheet group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-display text-lg text-ink">
                <span>Can someone else collect my garment for me?</span>
                <PinIcon className="h-4 w-4 shrink-0 text-ink/70 transition-transform group-open:rotate-45" />
              </summary>
              <div className="border-t border-dashed border-line px-6 py-4 text-sm leading-relaxed text-muted">
                Yes, once you have signed off on the final fitting in person. Let us know their name in advance and we will have the pressed garment bagged and ready during opening hours.
              </div>
            </details>

            <details className="tissue-sheet group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-display text-lg text-ink">
                <span>Do you store gowns before the wedding day?</span>
                <PinIcon className="h-4 w-4 shrink-0 text-ink/70 transition-transform group-open:rotate-45" />
              </summary>
              <div className="border-t border-dashed border-line px-6 py-4 text-sm leading-relaxed text-muted">
                Your gown stays hanging safely in our breathable cotton bags between your first fitting and your collection window in the week before the wedding.
              </div>
            </details>
          </div>
        </div>
      </section>

      <ClosingCta
        kicker="Ready to start"
        heading="Tell us your event date"
        body="Mention your suggested fitting windows in your message and we will reply with available times."
        actionLabel="Enquire about a fitting"
        href="/contact/"
      />
    </>
  );
}
