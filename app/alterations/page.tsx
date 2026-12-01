import type { Metadata } from 'next';
import { ChalkIcon, NotchIcon, PinIcon } from '../../components/art/icons';
import { PatternPiece } from '../../components/art/pattern-piece';
import { MiniTape } from '../../components/art/tape-measure';
import { CategoryJumpStrip } from '../../components/category-jump-strip';
import { ClosingCta } from '../../components/closing-cta';
import { PageHead } from '../../components/page-head';
import {
  alterationCategories,
  alterations,
  formatGuidePrice,
  rushSurchargePercent,
} from '../../content/alterations';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Alterations & guide prices',
  description:
    'Guide prices in AUD, standard turnaround days and rush options for bridal gowns, formal dresses, suits and pressing.',
  alternates: { canonical: absoluteUrl('/alterations/') },
};

export default function AlterationsPage() {
  return (
    <>
      <PageHead
        eyebrow="Alterations — guide prices"
        title="Alterations & guide prices"
        motif="bodice"
      >
        <p>
          Every price below is an AUD guide. Once your garment is pinned on you at the first fitting, we give you a clear written quote before any seam is opened.
        </p>
      </PageHead>

      <CategoryJumpStrip categories={alterationCategories} />

      <div className="pattern-paper py-14 md:py-20">
        <div className="wrap space-y-14 md:space-y-20">
          {alterationCategories.map((category, idx) => {
            const items = alterations.filter((item) => item.category === category.id);
            const rightWeighted = idx % 2 === 1;

            return (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`heading-${category.id}`}
                className={`tissue-sheet notched edge-pinked edge-pinked-sm relative overflow-hidden p-6 pb-10 sm:p-10 sm:pb-14 md:p-12 md:pb-16 ${
                  rightWeighted ? 'md:ml-auto md:max-w-[66rem]' : 'md:mr-auto md:max-w-[66rem]'
                }`}
              >
                {/* Large background corner pattern piece */}
                <div
                  className={`no-print pointer-events-none absolute -bottom-10 text-ink opacity-[0.16] dark:opacity-[0.14] ${
                    rightWeighted ? '-left-10' : '-right-10'
                  }`}
                  aria-hidden="true"
                >
                  <PatternPiece motif={category.motif} className="h-56 w-56 md:h-64 md:w-64" />
                </div>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5">
                    <div>
                      <p className="folio">Sheet 0{idx + 1}</p>
                      <h2
                        id={`heading-${category.id}`}
                        className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] text-ink"
                      >
                        {category.name}
                      </h2>
                    </div>
                    <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                      AUD guide · working days
                    </p>
                  </div>

                  <ul className="divide-y divide-dashed border-b border-dashed border-line">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className="grid gap-4 py-6 md:grid-cols-12 md:items-start md:gap-6"
                      >
                        {/* Item name & description along the dashed seam with notch */}
                        <div className="flex items-start gap-3 md:col-span-6">
                          <NotchIcon className="no-print mt-1.5 h-3.5 w-3.5 shrink-0 text-ink/70" />
                          <div>
                            <h3
                              className={`font-display text-xl leading-snug ${
                                item.available ? 'text-ink' : 'text-muted line-through decoration-ink/45'
                              }`}
                            >
                              {item.name}
                            </h3>
                            <p
                              className={`mt-1 text-sm ${
                                item.available ? 'text-muted' : 'text-muted/80 line-through decoration-muted/40'
                              }`}
                            >
                              {item.description}
                            </p>
                            {!item.available && item.availabilityNote ? (
                              <p className="mt-2 font-serif text-sm italic text-primary">
                                {item.availabilityNote}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        {/* Turnaround mini tape, rush chip & fitting count */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pl-6 md:col-span-4 md:pl-0">
                          <MiniTape days={item.turnaroundDays} />

                          {item.rushDays !== undefined ? (
                            <span className="border border-chalk/45 bg-paper/75 px-2 py-0.5 font-mono text-[11px] tracking-wider text-chalk uppercase">
                              Rush · {item.rushDays} {item.rushDays === 1 ? 'day' : 'days'}
                            </span>
                          ) : null}

                          <span
                            className="inline-flex items-center gap-1 font-mono text-[11px] tracking-wider text-muted uppercase"
                            title={`${item.fittings} ${item.fittings === 1 ? 'fitting' : 'fittings'}`}
                          >
                            {item.fittings > 0 ? (
                              <>
                                <span className="no-print inline-flex items-center" aria-hidden="true">
                                  {Array.from({ length: item.fittings }, (_, pinIdx) => (
                                    <PinIcon key={pinIdx} className="h-3.5 w-3.5 text-ink/75" />
                                  ))}
                                </span>
                                <span>
                                  {item.fittings} {item.fittings === 1 ? 'fitting' : 'fittings'}
                                </span>
                              </>
                            ) : (
                              <span>Drop-off</span>
                            )}
                          </span>
                        </div>

                        {/* Right-aligned Xanh Mono price */}
                        <div className="pl-6 md:col-span-2 md:pl-0 md:text-right">
                          <p
                            className={`font-mono text-2xl tracking-tight ${
                              item.available ? 'text-ink' : 'text-muted line-through'
                            }`}
                          >
                            {formatGuidePrice(item)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* How guide prices work — narrow editorial column with chalk-mark margin annotations */}
      <section className="relative bg-paper py-16 md:py-22">
        <div className="selvedge absolute inset-x-0 top-0" aria-hidden="true" />
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">How guide prices work</p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] text-ink">
              What moves a quote up or down
            </h2>
          </div>

          <div className="space-y-6 md:col-span-5">
            <p className="text-base text-ink">
              A plain crepe skirt hem sits at the lower end of the range; a gown with six tulle layers, horsehair braid and scalloped lace lifted by hand sits at the top.
            </p>
            <p className="text-base text-muted">
              Beading that must be unpicked and re-stitched along a seam, boned corsetry, and hand-finished silk linings add bench time. We talk through every line while the garment is pinned so there are no surprises at collection.
            </p>
            <p className="text-base text-muted">
              Where rush turnaround is listed on a row above, a{' '}
              <strong className="font-mono text-ink">{rushSurchargePercent}%</strong> rush surcharge applies. Items without a rush tag — such as layered bridal hems and gown restyles — need their full bench time.
            </p>
          </div>

          <aside aria-label="Chalk margin notes" className="space-y-4 border-l border-dashed border-chalk/55 pl-6 md:col-span-3">
            <div className="flex items-start gap-2.5">
              <ChalkIcon className="no-print mt-0.5 h-4 w-4 shrink-0" />
              <p className="font-mono text-xs leading-relaxed text-chalk">
                Layers &amp; horsehair braid add bench hours on hems.
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <ChalkIcon className="no-print mt-0.5 h-4 w-4 shrink-0" />
              <p className="font-mono text-xs leading-relaxed text-chalk">
                Hand-sewn lace &amp; beading are quoted at pinning.
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <ChalkIcon className="no-print mt-0.5 h-4 w-4 shrink-0" />
              <p className="font-mono text-xs leading-relaxed text-chalk">
                Rush ({rushSurchargePercent}%) applies only where offered.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <ClosingCta
        kicker="First pinning & written quote"
        heading="Tell us what you are bringing"
        body="Send your event date and the garments that need altering. We will reply with suggested fitting times."
        actionLabel="Enquire about a fitting"
        href="/contact/"
      />
    </>
  );
}
