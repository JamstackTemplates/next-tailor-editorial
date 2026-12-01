import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  alterationCategories,
  alterations,
  featuredAlterations,
  formatGuidePrice,
  rushSurchargePercent,
  validateAlterations,
  type AlterationItem,
} from '../content/alterations.ts';
import { business, headline } from '../content/business.ts';
import {
  plannerThresholds,
  validateFittings,
  weddingStages,
} from '../content/fittings.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const ROOT = fileURLToPath(new URL('../', import.meta.url));

function walkTsxFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) results.push(...walkTsxFiles(full));
    else if (/\.(tsx?|mjs)$/.test(entry)) results.push(full);
  }
  return results;
}

test('business content has actionable required fields', () => {
  assert.ok(headline.trim(), 'headline: required');
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.usefulToInclude.length >= 3, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) {
    assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
  }
  assert.equal(business.currency, 'AUD');
});

test('alterations catalog validates cleanly and rejects invalid owner edits with item IDs', () => {
  assert.doesNotThrow(() => validateAlterations(alterationCategories, alterations, rushSurchargePercent));
  assert.ok(featuredAlterations().length >= 4 && featuredAlterations().length <= 8);
  assert.equal(formatGuidePrice({ priceFrom: 180, priceTo: 420 }), '$180–$420');
  assert.equal(formatGuidePrice({ priceFrom: 35 }), '$35');

  const mutate = (id: string, patch: Partial<AlterationItem>) =>
    alterations.map((item) => (item.id === id ? { ...item, ...patch } : item));

  // Non-kebab ID
  assert.throws(
    () => validateAlterations(alterationCategories, mutate('bridal-bustle', { id: 'Bridal_Bustle' })),
    /Bridal_Bustle/,
  );
  // Duplicate ID
  assert.throws(
    () => validateAlterations(alterationCategories, [...alterations, { ...alterations[0] }]),
    new RegExp(alterations[0].id),
  );
  // Unknown category
  assert.throws(
    () =>
      validateAlterations(
        alterationCategories,
        mutate('bridal-bustle', { category: 'unknown' as AlterationItem['category'] }),
      ),
    /bridal-bustle/,
  );
  // Invalid priceFrom
  assert.throws(
    () => validateAlterations(alterationCategories, mutate('bridal-bustle', { priceFrom: 0 })),
    /bridal-bustle/,
  );
  // priceTo < priceFrom or > 2000
  assert.throws(
    () => validateAlterations(alterationCategories, mutate('bridal-bustle', { priceTo: 50 })),
    /bridal-bustle/,
  );
  assert.throws(
    () => validateAlterations(alterationCategories, mutate('bridal-bustle', { priceTo: 2500 })),
    /bridal-bustle/,
  );
  // turnaroundDays out of 1..60
  assert.throws(
    () => validateAlterations(alterationCategories, mutate('bridal-bustle', { turnaroundDays: 0 })),
    /bridal-bustle/,
  );
  assert.throws(
    () => validateAlterations(alterationCategories, mutate('bridal-bustle', { turnaroundDays: 65 })),
    /bridal-bustle/,
  );
  // rushDays >= turnaroundDays
  assert.throws(
    () => validateAlterations(alterationCategories, mutate('bridal-bustle', { rushDays: 7 })),
    /bridal-bustle/,
  );
  // fittings out of 0..4
  assert.throws(
    () => validateAlterations(alterationCategories, mutate('bridal-bustle', { fittings: 5 })),
    /bridal-bustle/,
  );
  // unavailable without availabilityNote
  assert.throws(
    () =>
      validateAlterations(
        alterationCategories,
        mutate('bridal-cups', { available: false, availabilityNote: '' }),
      ),
    /bridal-cups/,
  );
  // unavailable item marked featured
  assert.throws(
    () =>
      validateAlterations(
        alterationCategories,
        mutate('bridal-bustle', { available: false, availabilityNote: 'Paused', featured: true }),
      ),
    /bridal-bustle/,
  );
  // too few featured items (< 4)
  assert.throws(
    () =>
      validateAlterations(
        alterationCategories,
        alterations.map((item) => ({ ...item, featured: false })),
      ),
    /4–8/,
  );
});

test('fittings stages are ordered, non-overlapping and planner thresholds are ordered', () => {
  assert.doesNotThrow(() => validateFittings(weddingStages, plannerThresholds));

  // weeksBeforeFrom < weeksBeforeTo
  assert.throws(
    () =>
      validateFittings(
        weddingStages.map((s) => (s.id === 'consultation' ? { ...s, weeksBeforeFrom: 8, weeksBeforeTo: 10 } : s)),
        plannerThresholds,
      ),
    /consultation/,
  );

  // Overlapping windows
  assert.throws(
    () =>
      validateFittings(
        weddingStages.map((s) => (s.id === 'second-fitting' ? { ...s, weeksBeforeFrom: 10 } : s)),
        plannerThresholds,
      ),
    /second-fitting/,
  );

  // Misordered thresholds
  assert.throws(
    () => validateFittings(weddingStages, { minimumWeeks: 8, latestStandardWeeks: 8 }),
    /plannerThresholds/,
  );
});

test('LocalBusiness structured data matches alterations catalog in AUD and escapes inline JSON', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'LocalBusiness');
  assert.equal(schema.additionalType, 'https://en.wikipedia.org/wiki/Tailor');
  assert.equal(schema.email, business.email);
  const openCount = business.hours.filter((entry) => entry.opens && entry.closes).length;
  if (openCount > 0) {
    assert.ok(Array.isArray(schema.openingHoursSpecification));
    assert.equal(schema.openingHoursSpecification.length, openCount);
  } else {
    assert.equal(schema.openingHoursSpecification, undefined);
  }

  const offers = schema.hasOfferCatalog.itemListElement.flatMap((cat) => cat.itemListElement);
  assert.equal(offers.length, alterations.length);

  for (const item of alterations) {
    const match = offers.find((offer) => offer.itemOffered.name === item.name);
    assert.ok(match, `missing offer for ${item.id}`);
    assert.equal(match.priceSpecification.priceCurrency, 'AUD');
    assert.equal(match.priceSpecification.minPrice, item.priceFrom);
    assert.equal(match.priceSpecification.maxPrice, item.priceTo ?? item.priceFrom);
  }

  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('rush surcharge is read from rushSurchargePercent with no hard-coded 40%', () => {
  const files = [...walkTsxFiles(join(ROOT, 'app')), ...walkTsxFiles(join(ROOT, 'components'))];
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    assert.ok(!text.includes('40%'), `hard-coded "40%" found in ${file}`);
  }
});

test('no visible enquiry copy promises booked, reserved or confirmed appointments before reply', () => {
  const files = [
    ...walkTsxFiles(join(ROOT, 'app')),
    ...walkTsxFiles(join(ROOT, 'components')),
    ...walkTsxFiles(join(ROOT, 'content')),
  ];
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    // Remove the one permitted exception phrase
    const stripped = text.replace(/only confirmed once we've replied/gi, '');
    assert.doesNotMatch(stripped, /\b(booked|reserved|confirmed)\b/i, `disallowed appointment wording in ${file}`);
  }
});
