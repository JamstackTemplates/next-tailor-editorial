import type { ReactNode } from 'react';
import { site } from '../lib/site';
import { DraftingLines } from './art/backdrops';
import { HeroDressForm } from './art/hero-dress-form';
import { HeroTapeStrip } from './art/tape-measure';
import { SiteLink } from './site-link';

interface ContentProps {
  children: ReactNode;
}

/**
 * Splits a plain hero headline string to italicise the final clause in garnet:
 * - starting at the last space-separated "the", if present;
 * - otherwise the final sentence when there are multiple sentences;
 * - otherwise the trailing half of the words (or the whole string if single-word).
 */
function renderAccentHeading(text: string) {
  const trimmed = text.trim();
  const marker = ' the ';
  const idx = trimmed.lastIndexOf(marker);
  if (idx !== -1) {
    return (
      <>
        {trimmed.slice(0, idx + 1)}
        <em className="font-serif italic text-primary">{trimmed.slice(idx + 1)}</em>
      </>
    );
  }

  const sentences = trimmed.match(/[^.!?]+[.!?]*/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
  if (sentences.length > 1) {
    const before = `${sentences.slice(0, -1).join(' ')} `;
    const after = sentences[sentences.length - 1];
    return (
      <>
        {before}
        <em className="font-serif italic text-primary">{after}</em>
      </>
    );
  }

  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length <= 1) return trimmed;
  const splitAt = Math.ceil(words.length / 2);
  return (
    <>
      {`${words.slice(0, splitAt).join(' ')} `}
      <em className="font-serif italic text-primary">{words.slice(splitAt).join(' ')}</em>
    </>
  );
}

function HeroSection({ children }: ContentProps) {
  return (
    <section className="pattern-paper relative overflow-hidden">
      {/* Chalk pattern-drafting lines behind the headline and dress form */}
      <DraftingLines className="hidden text-chalk opacity-35 sm:block dark:opacity-45" />

      <div className="wrap relative grid items-center gap-6 pt-8 pb-8 md:grid-cols-12 md:gap-8 md:pt-12 md:pb-10 lg:pt-14">
        <div className="md:col-span-7 md:pr-4">{children}</div>

        {/* Desktop full dress form filling the right 5 columns */}
        <div className="no-print hidden md:col-span-5 md:block">
          <HeroDressForm labelName={site.name} className="mx-auto max-w-[420px]" />
        </div>
      </div>

      {/* Full-width cloth tape strip running beneath the hero */}
      <HeroTapeStrip />
    </section>
  );
}

function Kicker({ children }: ContentProps) {
  return (
    <p className="folio flex items-center gap-3">
      <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.65rem,6.2vw,5.4rem)] leading-[1.03] tracking-[-0.015em] text-ink">
      {renderAccentHeading(children)}
    </h1>
  );
}

function Introduction({ children }: { children: string }) {
  return (
    <p className="mt-5 max-w-[34rem] font-serif text-[clamp(1.06rem,1.45vw,1.28rem)] leading-relaxed italic text-muted">
      {children}
    </p>
  );
}

function Actions({ children }: ContentProps) {
  return (
    <div className="mt-7 grid grid-cols-[minmax(0,1fr)_8.5rem] items-end gap-3 md:mt-9 md:block">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">{children}</div>

      {/* Mobile cropped dress form (shoulders to waist, with tape & woven label) beside the stacked buttons */}
      <div className="no-print md:hidden">
        <HeroDressForm labelName={site.name} compact className="mx-auto w-full" />
      </div>
    </div>
  );
}

function PrimaryAction({ children, href = '/contact/' }: ContentProps & { href?: string }) {
  return (
    <SiteLink href={href} className="button w-full sm:w-auto">
      {children}
    </SiteLink>
  );
}

function SecondaryAction({ children, href = '/alterations/' }: ContentProps & { href?: string }) {
  return (
    <SiteLink href={href} className="button button-quiet w-full sm:w-auto">
      {children}
    </SiteLink>
  );
}

export const Hero = Object.assign(HeroSection, {
  Kicker,
  Heading,
  Introduction,
  Actions,
  PrimaryAction,
  SecondaryAction,
});
