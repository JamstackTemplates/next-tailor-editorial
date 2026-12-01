import type { ReactNode } from 'react';
import { WeddingRings } from './art/backdrops';
import { SiteLink } from './site-link';

interface ClosingCtaProps {
  kicker: string;
  heading: string;
  body: ReactNode;
  actionLabel: string;
  href?: string;
}

/**
 * Full-bleed garnet closing call-to-action band styled as a length of grosgrain
 * ribbon: saddle-stitched rows, faint interlocking wedding bands and a pinked
 * hem cut into the footer below. Inverse white-on-ink button.
 */
export function ClosingCta({
  kicker,
  heading,
  body,
  actionLabel,
  href = '/contact/',
}: ClosingCtaProps) {
  return (
    <section className="ribbon-band edge-pinked edge-overlap overflow-hidden bg-primary text-on-primary">
      <WeddingRings className="top-1/2 right-[-4rem] w-[22rem] -translate-y-1/2 text-on-primary opacity-[0.12] md:right-[8%] md:w-[26rem]" />
      <div className="wrap relative grid items-center gap-8 pt-16 pb-20 md:grid-cols-12 md:pt-20 md:pb-24">
        <div className="md:col-span-8">
          <p className="font-mono text-xs tracking-[0.16em] text-on-primary/80 uppercase">{kicker}</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.06] text-on-primary">
            {heading}
          </h2>
          <p className="mt-4 max-w-[36rem] text-base text-on-primary/90">{body}</p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <SiteLink href={href} className="button button-inverse w-full sm:w-auto">
            {actionLabel}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
