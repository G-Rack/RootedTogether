// Run: node --experimental-strip-types settlement.test.ts   (no Stripe needed)
import assert from "node:assert/strict";
import {
  stripeFeeEstimate, feeShortfallCents, creatorReversalCents, disputeWonReturnCents, payoutableCents, appFeeRefundCents,
} from "./settlement.ts";

let n = 0;
const t = (name: string, fn: () => void) => { fn(); n++; console.log("ok -", name); };

t("estimate matches checkout formula", () => {
  assert.equal(stripeFeeEstimate(10000), 320);   // 2.9% of $100 + 30c
  assert.equal(stripeFeeEstimate(1000), 59);
});
t("US card: actual == estimate -> no shortfall", () => {
  assert.equal(feeShortfallCents(10000, 320), 0);
});
t("international card: 3.9% + 30c on $100 -> $1.00 shortfall", () => {
  assert.equal(feeShortfallCents(10000, 420), 100);
});
t("currency conversion adds 1%: $50 sale", () => {
  assert.equal(feeShortfallCents(5000, stripeFeeEstimate(5000) + 50), 50);
});
t("fee cheaper than estimate -> never negative", () => {
  assert.equal(feeShortfallCents(10000, 250), 0);
  assert.equal(feeShortfallCents(10000, 0), 0);
});
// $100 sale, creator (10%) : app fee 1000 + 320 = 1320, transfer 8680
const T = { transferAmount: 8680, chargeAmount: 10000 };
t("full refund reverses the whole creator share", () => {
  assert.equal(creatorReversalCents({ ...T, transferReversed: 0, coveredCents: 10000 }), 8680);
});
t("partial refund ($40 of $100) reverses 40% of the share", () => {
  assert.equal(creatorReversalCents({ ...T, transferReversed: 0, coveredCents: 4000 }), 3472);
});
t("second partial refund only reverses the extra", () => {
  assert.equal(creatorReversalCents({ ...T, transferReversed: 3472, coveredCents: 7000 }), 2604);
});
t("already fully reversed -> nothing more (idempotent)", () => {
  assert.equal(creatorReversalCents({ ...T, transferReversed: 8680, coveredCents: 10000 }), 0);
});
t("dashboard already reversed it -> no double reversal", () => {
  assert.equal(creatorReversalCents({ ...T, transferReversed: 3472, coveredCents: 4000 }), 0);
});
t("never reverses more than is left; over-covered is capped", () => {
  assert.equal(creatorReversalCents({ ...T, transferReversed: 0, coveredCents: 99999 }), 8680);
});
t("refund + dispute together are not double counted past the charge", () => {
  assert.equal(creatorReversalCents({ ...T, transferReversed: 0, coveredCents: 4000 + 10000 }), 8680);
});
t("bad inputs -> 0", () => {
  assert.equal(creatorReversalCents({ transferAmount: 0, transferReversed: 0, chargeAmount: 0, coveredCents: 5 }), 0);
});
t("dispute won: give back what was reversed for it", () => {
  assert.equal(disputeWonReturnCents({ ...T, transferReversed: 8680, disputeAmount: 10000 }), 8680);
});
t("dispute won but nothing was reversed -> 0", () => {
  assert.equal(disputeWonReturnCents({ ...T, transferReversed: 0, disputeAmount: 10000 }), 0);
});
t("payout hold: $200 available, $120 sent in the last 7 days and all of it already available -> $80 payable", () => {
  assert.deepEqual(payoutableCents({ availableCents: 20000, pendingCents: 0, recentTransfersCents: 12000 }), { payoutableCents: 8000, heldCents: 12000 });
});
t("payout hold: recent money still pending is not double-held", () => {
  assert.deepEqual(payoutableCents({ availableCents: 20000, pendingCents: 12000, recentTransfersCents: 12000 }), { payoutableCents: 20000, heldCents: 0 });
});
t("payout hold: never negative", () => {
  assert.deepEqual(payoutableCents({ availableCents: 5000, pendingCents: 0, recentTransfersCents: 99999 }), { payoutableCents: 0, heldCents: 5000 });
});
// Real shape (sandbox): transfer is the FULL $100, our fee is $13.20 (10% + $3.20 card estimate), Stripe keeps $3.20.
const R = { appFeeAmount: 1320, appFeeRefunded: 0, stripeFeeCents: 320, chargeAmount: 10000 };
t("full refund: give back our $10.00 cut, keep the $3.20 Stripe keeps", () => {
  assert.equal(appFeeRefundCents({ ...R, coveredCents: 10000 }), 1000);
});
t("40% refund: give back $4.00", () => {
  assert.equal(appFeeRefundCents({ ...R, coveredCents: 4000 }), 400);
});
t("second refund only returns the extra (70% total = $7.00)", () => {
  assert.equal(appFeeRefundCents({ ...R, appFeeRefunded: 400, coveredCents: 7000 }), 300);
});
t("already returned -> nothing (idempotent)", () => {
  assert.equal(appFeeRefundCents({ ...R, appFeeRefunded: 1000, coveredCents: 10000 }), 0);
});
t("Stripe already returned the whole fee (refund_application_fee ticked) -> nothing more", () => {
  assert.equal(appFeeRefundCents({ ...R, appFeeRefunded: 1320, coveredCents: 10000 }), 0);
});
t("Stripe fee bigger than our whole fee -> keep it all", () => {
  assert.equal(appFeeRefundCents({ ...R, stripeFeeCents: 5000, coveredCents: 10000 }), 0);
});
t("international card (Stripe kept $4.20): give back $9.00", () => {
  assert.equal(appFeeRefundCents({ ...R, stripeFeeCents: 420, coveredCents: 10000 }), 900);
});
console.log(`\n${n} checks passed`);
