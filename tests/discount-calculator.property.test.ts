// From The New Engineering Ladder, Appendix A.8.
// packages/billing/tests/invariants/discount-calculator.property.test.ts
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { calculateFinalPrice } from '../../src/pricing';

describe('Invariant: Pricing & Discount Rules', () => {
  it('never produces a negative total or exceeds original subtotal', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 1_000_000 }), // subtotal in cents
        fc.integer({ min: 0, max: 100 }),       // discount percentage
        fc.integer({ min: 0, max: 50_000 }),    // flat credit in cents
        (subtotalCents, discountPct, creditCents) => {
          const result = calculateFinalPrice({
            subtotalCents,
            discountPct,
            creditCents,
          });

          expect(result.finalCents).toBeGreaterThanOrEqual(0);
          expect(result.finalCents).toBeLessThanOrEqual(subtotalCents);
        }
      ),
      { numRuns: 500, examples: [[0, 0, 1]] }
    );
  });

  it('matches a hand-computed case from the spec', () => {
    const result = calculateFinalPrice({ subtotalCents: 10_000, discountPct: 25, creditCents: 500 });
    expect(result.finalCents).toBe(7_000); // 10,000 less 25% is 7,500, less the 500 credit
  });
});
