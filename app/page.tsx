import type { Metadata } from 'next';
import { ChalkMarks, ThreadRun } from '../components/art/backdrops';
import { GarmentRail, SwingTag } from '../components/art/garment-rail';
import { NotchIcon, PinIcon, SpoolIcon } from '../components/art/icons';
import { PatternPiece } from '../components/art/pattern-piece';
import { TapeMeasure, type TapePin } from '../components/art/tape-measure';
import { WorkroomStillLife } from '../components/art/workroom-still-life';
import { ClosingCta } from '../components/closing-cta';
import { Hero } from '../components/hero';
import { HoursLedger } from '../components/hours-ledger';
import { SiteLink } from '../components/site-link';
import {
  featuredAlterations,
  formatGuidePrice,
  rushSurchargePercent,
} from '../content/alterations';
import { business, headline } from '../content/business';
import { formatWeeksWindow, weddingStages } from '../content/fittings';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

export default function HomePage() {
  const featured = featuredAlterations();
  const maxFeaturedDays = featured.reduce((max, item) => Math.max(max, item.turnaroundDays), 15);
  const telHref = business.phone ? `tel:${business.phone.replace(/[^\d+]/g, '')}` : '';

  const turnaroundPins: TapePin[] = featured
    .slice()
    .sort((a, b) => a.turnaroundDays - b.turnaroundDays)
    .map((item, idx) => ({
      id: item.id,
      value: item.turnaroundDays,
      label: item.name,
      sublabel: `${item.turnaroundDays} working ${item.turnaroundDays === 1 ? 'day' : 'days'}`,
      href: `/alterations/#${item.category}`,
      lane: idx % 2 === 0 ? 'top' : 'bottom',
    }));

  return (
    <>
      {/* 1. Hero — pattern paper, 7/5 asymmetric split + dress form + full-width tape strip */}
      <Hero>
        <Hero.Kicker>Wedding &amp; formal alterations</Hero.Kicker>
        <Hero.Heading>{headline}</Hero.Heading>
        <Hero.Introduction>
          Hems, bustles, take-ins and suit adjustments for weddings and formal events, with guide prices up front and a fitting plan that works back from your date.
        </Hero.Introduction>
        <Hero.Actions>
          <Hero.PrimaryAction href="/contact/">Enquire about a fitting</Hero.PrimaryAction>
          <Hero.SecondaryAction href="/alterations/">See guide prices</Hero.SecondaryAction>
        </Hero.Actions>
      </Hero>

      {/* 2. Guide prices at a glance — plain paper, brass garment rail, finished with a lace scallop hem */}
      <section className="edge-scallop edge-overlap z-[5] overflow-hidden bg-paper pt-16 pb-24 md:pt-24 md:pb-32">
        <ChalkMarks className="hidden md:block bottom-16 -left-24 w-[24rem] -scale-x-100 text-chalk opacity-30 md:left-[-4rem]" />
        <div className="lace-band" aria-hidden="true" />

        <div className="wrap relative">
          <div className="grid items-end gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow">Guide prices at a glance</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.15rem)] text-ink">
                Common alterations, priced before you pin
              </h2>
            </div>
            <div className="md:col-span-5 md:text-right">
              <p className="text-sm text-muted">
                Every guide price is in AUD and becomes a written quote once the garment is pinned on you.
              </p>
              <SiteLink
                href="/alterations/"
                className="text-link mt-3 inline-block font-mono text-xs tracking-[0.14em] uppercase"
              >
                Read the full guide price list →
              </SiteLink>
            </div>
          </div>

          <GarmentRail className="mt-10">
            {featured.map((item, idx) => (
              <SwingTag
                key={item.id}
                index={idx}
                href={`/alterations/#${item.category}`}
                name={item.name}
                price={formatGuidePrice(item)}
                turnaround={`${item.turnaroundDays} working ${item.turnaroundDays === 1 ? 'day' : 'days'}`}
              />
            ))}
          </GarmentRail>
        </div>
      </section>

      {/* 3. The turnaround tape — dark garment-bag band, its hem cut with pinking shears */}
      <section className="workroom-dark edge-pinked edge-pinked-lg edge-overlap z-[4] overflow-hidden pt-24 pb-22 md:pt-30 md:pb-28">
        <ThreadRun className="hidden md:block right-0 bottom-6 left-0 h-28 w-full text-bag-muted opacity-45" />
        {/* Oversized ghost numeral behind the tape */}
        <span
          className="pointer-events-none absolute -top-6 right-4 font-display text-[clamp(10rem,24vw,19rem)] leading-none text-bag-ink/[0.06] select-none"
          aria-hidden="true"
        >
          {maxFeaturedDays}
        </span>

        <div className="wrap relative z-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-tape uppercase">
              The turnaround tape
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.2rem)] text-bag-ink">
              Working days on the cutting table
            </h2>
            <p className="mt-3 text-base text-bag-muted">
              Standard turnaround runs from three working days for a trouser hem to fifteen for a multi-layer bridal hem.
            </p>
          </div>

          <TapeMeasure
            min={0}
            max={20}
            step={5}
            unit="DAYS"
            pins={turnaroundPins}
            onDark
            className="mt-10"
          />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-bag-line pt-6 text-sm text-bag-muted">
            <p className="max-w-2xl">
              Need a faster finish? Rush turnaround is available on selected alterations for a{' '}
              <strong className="font-mono text-tape">{rushSurchargePercent}%</strong> surcharge, subject to the workroom&apos;s current queue.
            </p>
            <SiteLink
              href="/fittings/"
              className="font-mono text-xs tracking-[0.14em] text-tape uppercase underline underline-offset-4 hover:text-bag-ink"
            >
              Check fitting turnaround →
            </SiteLink>
          </div>
        </div>
      </section>

      {/* 4. Your fittings, counted back from the date — editorial 2-column on pattern paper */}
      <section className="pattern-paper relative overflow-hidden pt-24 pb-20 md:pt-30 md:pb-26">
        <div
          className="decor no-print pointer-events-none absolute -bottom-32 -left-52 -rotate-12 text-ink opacity-[0.11] dark:opacity-[0.16]"
          aria-hidden="true"
        >
          <PatternPiece motif="skirt-panel" className="h-[26rem] w-[26rem]" />
        </div>

        <div className="wrap relative grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="flex flex-col justify-between md:col-span-5">
            <div>
              <p className="eyebrow">Your fittings, counted back from the date</p>
              <blockquote className="mt-6 border-l-2 border-primary pl-6 font-serif text-[clamp(1.55rem,2.7vw,2.25rem)] leading-[1.32] italic text-ink">
                &ldquo;Start about twelve weeks out. The gown needs time to settle between fittings.&rdquo;
              </blockquote>
              <p className="mt-6 text-base text-muted">
                Four quiet appointments take a gown from first pinning to final press without rushing a single seam.
              </p>
            </div>

            <div className="mt-8">
              <SiteLink href="/fittings/" className="button button-quiet">
                Plan your fitting dates
              </SiteLink>
            </div>
          </div>

          <div className="md:col-span-7">
            <ol className="relative border-l border-dashed border-line pl-7 sm:pl-9">
              {weddingStages.map((stage) => (
                <li key={stage.id} className="relative pb-9 last:pb-0">
                  <span
                    className="absolute top-1.5 -left-[2.2rem] flex h-5 w-5 items-center justify-center bg-paper sm:-left-[2.7rem]"
                    aria-hidden="true"
                  >
                    <NotchIcon className="h-3.5 w-3.5 text-ink" />
                  </span>

                  <div className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:items-baseline sm:gap-6">
                    <p className="font-mono text-2xl tracking-tight text-primary sm:text-3xl">
                      {formatWeeksWindow(stage)}
                    </p>
                    <div>
                      <h3 className="font-display text-xl text-ink">{stage.name}</h3>
                      <p className="mt-1 text-sm text-muted">{stage.whatHappens}</p>
                      <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-chalk uppercase">
                        {stage.durationMinutes} minutes
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. From the workroom — tissue band edged with selvedge above and torn pattern tissue below */}
      <section className="edge-torn edge-overlap z-[3] overflow-hidden bg-tissue pt-20 pb-24 md:pt-26 md:pb-30">
        <div className="selvedge absolute inset-x-0 top-0" aria-hidden="true" />
        <ThreadRun className="hidden md:block bottom-10 left-[-8%] h-32 w-[70%] -scale-x-100 text-ink opacity-35" />

        <div className="wrap relative grid items-start gap-10 md:grid-cols-12">
          <div className="no-print md:col-span-5">
            <WorkroomStillLife className="mx-auto max-w-[370px] text-ink" />
          </div>

          <div className="md:col-span-7">
            <p className="eyebrow">From the workroom</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3rem)] text-ink">
              Pinned on the body, never guessed from a photo
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink md:columns-2 md:gap-8">
              <p className="editorial-dropcap break-inside-avoid">
                Every seam begins with you standing in the shoes and undergarments you will wear on the day. We chalk and pin every hem, bodice and sleeve in person, so you see the drape before a pair of shears touches the cloth.
              </p>
              <p className="break-inside-avoid">
                Our tables are set up for delicate wedding and formal cloths —{' '}
                <span className="font-mono text-xs tracking-[0.1em] text-chalk uppercase">
                  silk, lace, tulle, crepe, wool barathea and horsehair braid
                </span>{' '}
                — with scalloped lace edges lifted and hand-stitched back into place after hemming.
              </p>
              <p className="break-inside-avoid">
                Whether it is a multi-layer bridal gown, a bridesmaid dress ordered online, or a tuxedo jacket that needs cleaner sleeve pitch, you leave the first fitting with a clear written quote and realistic dates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Find us — pattern paper with a stitched tissue sheet pinned over an offset under-sheet */}
      <section className="pattern-paper pt-24 pb-20 md:pt-30 md:pb-26">
        <div className="wrap">
          <div className="relative mx-auto max-w-5xl">
            <div
              className="decor no-print tissue-sheet pointer-events-none absolute inset-0 translate-x-3 translate-y-4 rotate-[1.4deg] opacity-70"
              aria-hidden="true"
            />
            <div className="tissue-sheet stitch-frame relative p-7 sm:p-10 md:p-12">
              {/* Corner dressmaker pins */}
              <PinIcon className="no-print absolute top-3 left-3 h-4 w-4 text-ink/75" />
              <PinIcon className="no-print absolute top-3 right-3 h-4 w-4 rotate-90 text-ink/75" />
              <PinIcon className="no-print absolute bottom-3 left-3 h-4 w-4 -rotate-90 text-ink/75" />
              <PinIcon className="no-print absolute right-3 bottom-3 h-4 w-4 rotate-180 text-ink/75" />

              <div className="grid gap-10 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p className="eyebrow">Find us</p>
                  <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] text-ink">
                    Visit the workroom
                  </h2>

                  {business.address ? (
                    <>
                      <p className="mt-4 text-base text-muted">
                        Find us upstairs in the arcade, two doors from the glass dome.
                      </p>
                      <p className="mt-5 flex items-start gap-2.5 text-sm text-ink">
                        <SpoolIcon className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                        <span>{business.address}</span>
                      </p>
                    </>
                  ) : null}

                  {business.phone ? (
                    <p className="mt-3 flex items-center gap-2.5 text-sm">
                      <SpoolIcon className="h-4 w-4 shrink-0 text-brass" />
                      <a href={telHref} className="text-link font-mono">
                        {business.phone}
                      </a>
                    </p>
                  ) : null}

                  <p className="mt-3 flex items-center gap-2.5 text-sm">
                    <SpoolIcon className="h-4 w-4 shrink-0 text-brass" />
                    <a href={`mailto:${business.email}`} className="text-link wrap-anywhere">
                      {business.email}
                    </a>
                  </p>
                </div>

                <div className="md:col-span-7">
                  <HoursLedger hours={business.hours} note={business.hoursNote} showIcons />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Tell us your date — full-bleed garnet closing CTA */}
      <ClosingCta
        kicker="Tell us your date"
        heading="Ready to plan your fittings?"
        body="Share your event date and the garments you are bringing. We will reply with suggested fitting times."
        actionLabel="Enquire about a fitting"
        href="/contact/"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />
    </>
  );
}
