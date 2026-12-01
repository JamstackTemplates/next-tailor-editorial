import { UnravelledSpool } from '../components/art/unravelled-spool';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="pattern-paper py-20 md:py-28">
      <div className="wrap">
        <p className="folio flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
          <span>404 — loose thread</span>
        </p>

        <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.04] text-ink">
          This seam has come undone.
        </h1>

        <p className="mt-5 max-w-[34rem] text-lg text-muted">
          The page you looked for isn&apos;t on the cutting table. Head back to the front of the workroom or browse the guide price list.
        </p>

        <div className="my-10">
          <UnravelledSpool className="max-w-4xl text-ink" />
        </div>

        <div className="flex flex-wrap gap-3">
          <SiteLink href="/" className="button">
            Back to home
          </SiteLink>
          <SiteLink href="/alterations/" className="button button-quiet">
            See guide prices
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
