import { business } from '../content/business';
import { site } from '../lib/site';
import { SeamDivider } from './art/seam-divider';
import { HoursLedger } from './hours-ledger';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';

export function SiteFooter() {
  const telHref = business.phone ? `tel:${business.phone.replace(/[^\d+]/g, '')}` : '';

  return (
    <footer className="workroom-dark mt-0 text-bag-ink">
      <SeamDivider inverted className="pt-6" />

      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        {/* Woven garment label & contact column */}
        <div className="md:col-span-5">
          <div className="inline-block max-w-full">
            <SiteLink
              href="/"
              className="woven-label inline-block max-w-full px-5 py-3 text-base leading-snug no-underline hover:no-underline"
              aria-label={site.name}
            >
              <Wordmark name={site.name} className="block break-words text-[#1F1B1E]" />
            </SiteLink>
          </div>

          <dl className="mt-6 space-y-3 text-sm text-bag-muted">
            {business.address ? (
              <div>
                <dt className="font-mono text-[11px] tracking-[0.14em] text-brass uppercase">Workroom</dt>
                <dd className="mt-0.5 text-bag-ink">{business.address}</dd>
              </div>
            ) : null}

            <div>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-brass uppercase">Email</dt>
              <dd className="mt-0.5">
                <a
                  href={`mailto:${business.email}`}
                  className="wrap-anywhere text-bag-ink underline decoration-brass/70 underline-offset-4 hover:text-tape"
                >
                  {business.email}
                </a>
              </dd>
            </div>

            {business.phone ? (
              <div>
                <dt className="font-mono text-[11px] tracking-[0.14em] text-brass uppercase">Telephone</dt>
                <dd className="mt-0.5">
                  <a
                    href={telHref}
                    className="font-mono text-bag-ink underline decoration-brass/70 underline-offset-4 hover:text-tape"
                  >
                    {business.phone}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>

        {/* Hours column */}
        <div className="md:col-span-4">
          <HoursLedger hours={business.hours} note={business.hoursNote} inverted />
        </div>

        {/* Navigation column */}
        <div className="flex flex-col justify-between gap-8 md:col-span-3 md:items-end md:text-right">
          <nav aria-label="Footer" className="flex flex-col gap-3">
            <span className="font-mono text-xs tracking-[0.14em] text-bag-muted uppercase">Pages</span>
            <SiteLink href="/" className="font-mono text-xs tracking-[0.16em] text-bag-ink uppercase hover:text-tape">
              Home
            </SiteLink>
            <SiteLink
              href="/alterations/"
              className="font-mono text-xs tracking-[0.16em] text-bag-ink uppercase hover:text-tape"
            >
              Alterations
            </SiteLink>
            <SiteLink
              href="/fittings/"
              className="font-mono text-xs tracking-[0.16em] text-bag-ink uppercase hover:text-tape"
            >
              Fittings
            </SiteLink>
            <SiteLink
              href="/contact/"
              className="font-mono text-xs tracking-[0.16em] text-bag-ink uppercase hover:text-tape"
            >
              Contact
            </SiteLink>
          </nav>

          <p className="text-xs text-bag-muted">
            <span title="Made with love by jamstacks.net">
              with <span role="img" aria-label="love">❤️</span>{' '}
              <a
                className="text-bag-ink no-underline hover:text-tape hover:underline"
                href="https://jamstacks.net"
              >
                jamstacks.net
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
