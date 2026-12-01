import type { Metadata } from 'next';
import { PinIcon, ThimbleIcon } from '../../components/art/icons';
import { CopyEmail } from '../../components/copy-email';
import { HoursLedger } from '../../components/hours-ledger';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { business } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const telHref = business.phone ? `tel:${business.phone.replace(/[^\d+]/g, '')}` : '';

  return (
    <>
      <PageHead
        eyebrow="Contact — fitting enquiries"
        title={business.enquiries.title}
        motif="hanger"
      >
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      <div className="pattern-paper py-14 md:py-20">
        <div className="wrap grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Hosted support form or email fallback on a tissue sheet */}
          <section aria-label="Enquiry form" className="tissue-sheet stitch-frame p-7 sm:p-10 lg:col-span-7">
            <p className="folio mb-5">Fitting &amp; alteration enquiry</p>
            {hosted ? (
              <JamstacksSupportForm
                siteId={site.jamstacksSite}
                embedUrl={site.jamstacksEmbedUrl}
                email={business.email}
              />
            ) : (
              <div className="space-y-4">
                <h2 className="font-display text-2xl text-ink">Write to us directly</h2>
                <p className="text-base text-muted">
                  The online enquiry form is not connected on this preview. Send your fitting enquiry directly by email and we will reply with suggested times.
                </p>
                <div className="pt-2">
                  <a
                    href={`mailto:${business.email}`}
                    className="button"
                  >
                    Email {business.email}
                  </a>
                </div>
              </div>
            )}
          </section>

          {/* Right: Work docket with checklist, email, phone, address and hours */}
          <aside aria-label="Workroom docket and contact details" className="docket-card edge-pinked edge-pinked-sm pb-3 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-line bg-paper/65 px-6 py-4">
              <span className="font-mono text-xs tracking-[0.16em] text-ink uppercase">
                Work docket · what to include
              </span>
              <span className="no-print flex items-center gap-2 text-ink/75" aria-hidden="true">
                <ThimbleIcon className="h-4 w-4" />
                <PinIcon className="h-4 w-4" />
              </span>
            </div>

            <div className="px-6 py-6">
              <ul className="space-y-2.5 text-sm text-ink">
                {business.enquiries.usefulToInclude.map((tip, idx) => (
                  <li key={tip} className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-primary">0{idx + 1}</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="docket-perforation space-y-5 px-6 py-6">
              <div>
                <h2 className="font-mono text-xs tracking-[0.14em] text-muted uppercase">Email</h2>
                <p className="mt-1.5">
                  <a className="text-link wrap-anywhere text-base" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <CopyEmail email={business.email} />
                </div>
              </div>

              {business.phone ? (
                <div>
                  <h2 className="font-mono text-xs tracking-[0.14em] text-muted uppercase">Telephone</h2>
                  <p className="mt-1">
                    <a className="text-link font-mono text-base" href={telHref}>
                      {business.phone}
                    </a>
                  </p>
                </div>
              ) : null}

              {business.address ? (
                <div>
                  <h2 className="font-mono text-xs tracking-[0.14em] text-muted uppercase">Workroom</h2>
                  <p className="mt-1 text-sm text-ink">{business.address}</p>
                </div>
              ) : null}

              {business.hours.length > 0 ? (
                <div className="pt-2">
                  <HoursLedger hours={business.hours} note={business.hoursNote} />
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
