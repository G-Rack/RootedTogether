// Connect settlement protections for destination charges (platform = merchant of record).
//
// Three gaps this closes (see the Connect hardening plan):
//   1. Card-fee shortfall: checkout adds an ESTIMATE of Stripe's card fee (2.9% + 30c) to our
//      application fee. After payment we read the ACTUAL fee and, if it was higher (international or
//      currency-conversion cards), reverse the difference from the creator's transfer.
//   2. Refunds: make sure the creator's share of every refund is pulled back, whether the refund
//      was made from the Stripe dashboard or the API.
//   3. Disputes: pull back the creator's share of a disputed amount straight away; give it back if
//      the dispute is won.
// Plus a payout hold: creators can only pay out money that is older than PAYOUT_HOLD_DAYS, so
// there is still money in their Stripe balance to reverse if a refund or dispute arrives.
//
// The pure functions at the top have no Stripe or Deno dependencies, so they are unit tested
// (settlement.test.ts). The Stripe calls at the bottom take the Stripe client as an argument.

export const PAYOUT_HOLD_DAYS = 7;

// MUST match stripeFeeEstimate() in create-checkout-session and create-service-checkout.
export function stripeFeeEstimate(priceCents: number): number {
  return Math.round(priceCents * 0.029) + 30;
}

// How much more than our estimate Stripe really charged. 0 when the estimate covered it.
export function feeShortfallCents(priceCents: number, actualStripeFeeCents: number): number {
  if (!(actualStripeFeeCents > 0)) return 0;
  return Math.max(0, Math.round(actualStripeFeeCents) - stripeFeeEstimate(priceCents));
}

// How much of the creator's transfer must be pulled back so that `coveredCents` of the charge
// (refunded + disputed) is no longer funded by the creator's share. Proportional, never more than
// what is left on the transfer, never negative. Safe to call again: it subtracts what is already reversed.
export function creatorReversalCents(o: {
  transferAmount: number;
  transferReversed: number;
  chargeAmount: number;
  coveredCents: number;
}): number {
  if (!(o.chargeAmount > 0) || !(o.transferAmount > 0)) return 0;
  const covered = Math.min(Math.max(o.coveredCents, 0), o.chargeAmount);
  const owed = Math.round((o.transferAmount * covered) / o.chargeAmount);
  const left = o.transferAmount - o.transferReversed;
  return Math.max(0, Math.min(owed - o.transferReversed, left));
}

// How much of OUR application fee goes back to the creator when part of a sale is refunded or lost in a dispute.
// Stripe never returns its own card fee on a refund, so we keep that much of our fee and give back the rest
// (our percentage cut). That way a refund costs us nothing, and the creator is only out the card fee, which is
// the same card fee their Terms already deduct from every sale. Proportional to how much was refunded; repeat-safe.
export function appFeeRefundCents(o: {
  appFeeAmount: number;
  appFeeRefunded: number;
  stripeFeeCents: number;
  chargeAmount: number;
  coveredCents: number;
}): number {
  if (!(o.chargeAmount > 0) || !(o.appFeeAmount > 0)) return 0;
  const covered = Math.min(Math.max(o.coveredCents, 0), o.chargeAmount);
  const keep = Math.min(Math.max(o.stripeFeeCents, 0), o.appFeeAmount);
  const target = Math.round(((o.appFeeAmount - keep) * covered) / o.chargeAmount);
  return Math.max(0, Math.min(target - o.appFeeRefunded, o.appFeeAmount - o.appFeeRefunded));
}

// When a dispute is won, the creator's share of the disputed amount goes back to them.
export function disputeWonReturnCents(o: {
  transferAmount: number;
  transferReversed: number;
  chargeAmount: number;
  disputeAmount: number;
}): number {
  if (!(o.chargeAmount > 0) || !(o.transferAmount > 0)) return 0;
  const share = Math.round((o.transferAmount * Math.min(o.disputeAmount, o.chargeAmount)) / o.chargeAmount);
  return Math.max(0, Math.min(share, o.transferReversed));
}

// What a creator may pay out now. `recentTransfersCents` = money sent to them in the last
// PAYOUT_HOLD_DAYS (net of reversals). Part of it may still be "pending" at Stripe (not yet in
// `available`), so only the part that already reached `available` has to be held back.
export function payoutableCents(o: {
  availableCents: number;
  pendingCents: number;
  recentTransfersCents: number;
}): { payoutableCents: number; heldCents: number } {
  const recentAlreadyAvailable = Math.max(0, o.recentTransfersCents - Math.max(0, o.pendingCents));
  const held = Math.min(Math.max(0, o.availableCents), recentAlreadyAvailable);
  return { payoutableCents: Math.max(0, o.availableCents - held), heldCents: held };
}

// ---------------------------------------------------------------------------
// Stripe calls. `stripe` is the Stripe SDK client (esm.sh stripe@17). Every call is idempotent,
// and a failure is returned/logged, never thrown into the webhook (a bookkeeping problem must not
// make Stripe retry a payment event forever).
// ---------------------------------------------------------------------------

export type SettlementResult = { action: string; amountCents?: number; note?: string };

// 1. Card-fee shortfall. Call after a paid destination charge.
// Stripe attaches the transfer and the fee ledger entry a second or two AFTER the payment succeeds
// (found in sandbox testing), so wait for them instead of reading them too early.
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function waitForSettledCharge(stripe: any, paymentIntentId: string): Promise<{ skip?: string; charge?: any }> {
  for (let i = 0; i < 8; i++) {
    const pi = await stripe.paymentIntents.retrieve(paymentIntentId, {
      expand: ["latest_charge.balance_transaction"],
    });
    if (!pi.transfer_data?.destination) return { skip: "not a destination charge" };
    const ch = pi.latest_charge;
    if (ch && typeof ch !== "string" && ch.transfer && ch.balance_transaction && typeof ch.balance_transaction !== "string") {
      return { charge: ch };
    }
    await sleep(2000);
  }
  return { skip: "transfer or fee not attached yet (gave up after ~16s)" };
}

// Stripe's real card fee for a payment, in cents. Stripe attaches it a second or two AFTER the payment
// succeeds, so wait for it (reading it too early gave 0). Works for any charge, not only destination charges.
// Returns 0 if it never shows up or on any error (it is only used for bookkeeping, never for moving money).
export async function waitForStripeFee(stripe: any, paymentIntentId: string): Promise<number> {
  try {
    for (let i = 0; i < 8; i++) {
      const pi = await stripe.paymentIntents.retrieve(paymentIntentId, {
        expand: ["latest_charge.balance_transaction"],
      });
      const ch = pi.latest_charge;
      const bt = ch && typeof ch !== "string" ? ch.balance_transaction : null;
      if (bt && typeof bt !== "string") {
        return (bt.fee_details || [])
          .filter((d: any) => d.type === "stripe_fee")
          .reduce((sum: number, d: any) => sum + d.amount, 0);
      }
      await sleep(2000);
    }
  } catch (e) {
    console.error("waitForStripeFee failed:", paymentIntentId, e);
  }
  return 0;
}

export async function reconcileFeeGap(stripe: any, paymentIntentId: string): Promise<SettlementResult> {
  try {
    const settled = await waitForSettledCharge(stripe, paymentIntentId);
    if (!settled.charge) return { action: "skip", note: settled.skip };
    const charge = settled.charge;
    const transferId = typeof charge.transfer === "string" ? charge.transfer : charge.transfer.id;
    const bt = charge.balance_transaction;
    const actualFee = (bt.fee_details || [])
      .filter((d: any) => d.type === "stripe_fee")
      .reduce((sum: number, d: any) => sum + d.amount, 0);
    const shortfall = feeShortfallCents(charge.amount, actualFee);
    if (shortfall <= 0) return { action: "none", note: `estimate covered fee (${actualFee})` };
    const transfer = await stripe.transfers.retrieve(transferId);
    const room = transfer.amount - (transfer.amount_reversed || 0);
    const amount = Math.min(shortfall, room);
    if (amount <= 0) return { action: "uncovered", amountCents: shortfall, note: "no creator funds left to reverse" };
    await stripe.transfers.createReversal(
      transferId,
      { amount, metadata: { rt_reason: "card_fee_shortfall", rt_charge: charge.id, rt_actual_fee: String(actualFee) } },
      { idempotencyKey: `rt-feegap-${charge.id}` },
    );
    return { action: "reversed", amountCents: amount, note: `actual fee ${actualFee}, shortfall ${shortfall}` };
  } catch (e) {
    console.error("reconcileFeeGap failed:", paymentIntentId, e);
    return { action: "error", note: String((e as Error)?.message || e) };
  }
}

async function reverseCreatorShare(stripe: any, chargeId: string, extraCoveredCents: number, why: string): Promise<SettlementResult> {
  const charge = await stripe.charges.retrieve(chargeId);
  const transferId = typeof charge.transfer === "string" ? charge.transfer : charge.transfer?.id;
  if (!transferId) return { action: "skip", note: "not a destination charge" };
  const transfer = await stripe.transfers.retrieve(transferId);
  const owe = creatorReversalCents({
    transferAmount: transfer.amount,
    transferReversed: transfer.amount_reversed || 0,
    chargeAmount: charge.amount,
    coveredCents: (charge.amount_refunded || 0) + extraCoveredCents,
  });
  if (owe <= 0) return { action: "none", note: "creator share already reversed" };
  const target = (transfer.amount_reversed || 0) + owe;
  try {
    await stripe.transfers.createReversal(
      transferId,
      { amount: owe, metadata: { rt_reason: why, rt_charge: chargeId } },
      { idempotencyKey: `rt-${why}-${chargeId}-${target}` },
    );
    return { action: "reversed", amountCents: owe };
  } catch (e) {
    // Most likely the creator's balance no longer holds the money (already paid out).
    console.error(`Creator reversal FAILED (${why}) charge=${chargeId} amount=${owe}:`, e);
    return { action: "uncollected", amountCents: owe, note: String((e as Error)?.message || e) };
  }
}

async function refundAppFee(stripe: any, chargeId: string, extraCoveredCents: number, why: string): Promise<SettlementResult> {
  const charge = await stripe.charges.retrieve(chargeId, { expand: ["balance_transaction"] });
  const feeId = typeof charge.application_fee === "string" ? charge.application_fee : charge.application_fee?.id;
  if (!feeId) return { action: "skip", note: "no application fee" };
  const fee = await stripe.applicationFees.retrieve(feeId);
  const bt = charge.balance_transaction;
  const stripeFee = bt && typeof bt !== "string"
    ? (bt.fee_details || []).filter((d: any) => d.type === "stripe_fee").reduce((sum: number, d: any) => sum + d.amount, 0)
    : 0;
  const amount = appFeeRefundCents({
    appFeeAmount: fee.amount,
    appFeeRefunded: fee.amount_refunded || 0,
    stripeFeeCents: stripeFee,
    chargeAmount: charge.amount,
    coveredCents: (charge.amount_refunded || 0) + extraCoveredCents,
  });
  if (amount <= 0) return { action: "none", note: "our fee already returned" };
  try {
    await stripe.applicationFees.createRefund(
      feeId,
      { amount, metadata: { rt_reason: why, rt_charge: chargeId } },
      { idempotencyKey: `rt-feerefund-${chargeId}-${(fee.amount_refunded || 0) + amount}` },
    );
    return { action: "fee_returned", amountCents: amount };
  } catch (e) {
    console.error(`Application fee refund FAILED (${why}) charge=${chargeId} amount=${amount}:`, e);
    return { action: "error", amountCents: amount, note: String((e as Error)?.message || e) };
  }
}

// 2. Refund (charge.refunded): pull back the creator's share of everything refunded so far.
export async function reverseForRefund(stripe: any, chargeId: string): Promise<SettlementResult> {
  try {
    const reversed = await reverseCreatorShare(stripe, chargeId, 0, "refund");
    if (reversed.action === "skip") return reversed;
    const fee = await refundAppFee(stripe, chargeId, 0, "refund");
    return { ...reversed, note: `${reversed.note ? reversed.note + "; " : ""}our fee: ${fee.action}${fee.amountCents ? " " + fee.amountCents : ""}` };
  } catch (e) {
    console.error("reverseForRefund failed:", chargeId, e);
    return { action: "error", note: String((e as Error)?.message || e) };
  }
}

// 3a. Dispute opened (charge.dispute.created) or lost (charge.dispute.closed, lost): pull back the share.
export async function reverseForDispute(stripe: any, chargeId: string, disputeAmountCents: number, lost = false): Promise<SettlementResult> {
  try {
    const reversed = await reverseCreatorShare(stripe, chargeId, disputeAmountCents, "dispute");
    if (!lost || reversed.action === "skip") return reversed;
    const fee = await refundAppFee(stripe, chargeId, disputeAmountCents, "dispute_lost");
    return { ...reversed, note: `${reversed.note ? reversed.note + "; " : ""}our fee: ${fee.action}${fee.amountCents ? " " + fee.amountCents : ""}` };
  } catch (e) {
    console.error("reverseForDispute failed:", chargeId, e);
    return { action: "error", note: String((e as Error)?.message || e) };
  }
}

// 3b. Dispute won (charge.dispute.closed, won): Stripe returns the money to us; send the creator's share back.
export async function returnForWonDispute(stripe: any, chargeId: string, disputeId: string, disputeAmountCents: number): Promise<SettlementResult> {
  try {
    const charge = await stripe.charges.retrieve(chargeId);
    const transferId = typeof charge.transfer === "string" ? charge.transfer : charge.transfer?.id;
    if (!transferId) return { action: "skip", note: "not a destination charge" };
    const transfer = await stripe.transfers.retrieve(transferId);
    const back = disputeWonReturnCents({
      transferAmount: transfer.amount,
      transferReversed: transfer.amount_reversed || 0,
      chargeAmount: charge.amount,
      disputeAmount: disputeAmountCents,
    });
    if (back <= 0) return { action: "none", note: "nothing was reversed" };
    // Already sent back? (Stripe re-sends events, and a failed attempt must be allowed to retry, so
    // check our own earlier transfers instead of relying on one fixed idempotency key.)
    const earlier = await stripe.transfers.list({ destination: transfer.destination, limit: 100 });
    if ((earlier.data || []).some((t: any) => t.metadata?.rt_dispute === disputeId)) {
      return { action: "none", note: "creator share already sent back" };
    }
    await stripe.transfers.create(
      {
        amount: back,
        currency: transfer.currency,
        destination: transfer.destination,
        metadata: { rt_reason: "dispute_won", rt_charge: chargeId, rt_dispute: disputeId },
      },
      { idempotencyKey: `rt-dispute-won-${disputeId}-${Math.floor(Date.now() / 600000)}` }, // 10-minute bucket: guards double clicks, never replays an old failure for long
    );
    return { action: "returned", amountCents: back };
  } catch (e) {
    // Stripe returns won-dispute money to our balance, but it is not available the same minute
    // (found in sandbox testing). Say "retry later" so the webhook answers with an error and Stripe re-sends it.
    if ((e as any)?.code === "balance_insufficient") {
      console.error("Won dispute: our available balance is not ready yet, will retry:", disputeId);
      return { action: "retry_later", note: "platform balance not available yet" };
    }
    console.error("returnForWonDispute failed:", disputeId, e);
    return { action: "error", note: String((e as Error)?.message || e) };
  }
}
