# 9. Deep Research — Pool Mathematics and Settlement

**Status:** Research findings and proposed design controls. Not a final approved rulebook.  
**Scope:** Regular Fugo Arena pools; regulatory analysis intentionally excluded.

## 9.1 The central design choice

Fugo Arena's working model is a fixed-percentage allocation from a gross accepted-stake pool, followed by proportional sharing of the winner allocation among valid winning stake units. This is a pari-mutuel-style structure, not a fixed-odds promise.

The model is understandable only if the platform publishes:
- the exact pool contribution base;
- the allocation percentages;
- how voids and refunds are removed;
- what constitutes a winning unit;
- the payout formula;
- rounding and residual handling;
- when a payout becomes final.

A useful technical reference is the Iowa Racing and Gaming Commission's published pari-mutuel calculation procedure. It distinguishes gross pool, refunds, takeout, net pool, amount bet on winners, price calculation and breakage. Fugo Arena's proposed formula is simpler, but it should adopt the same discipline of defining every calculation stage: https://irgc.iowa.gov/media/130/download

## 9.2 Proposed calculation sequence

For each independently settled pool:

1. Record all accepted stakes.
2. Remove stakes that are validly refunded or voided under the published rules.
3. Calculate the eligible gross pool base.
4. Apply the four allocation percentages to that base.
5. Determine the total qualifying winning stake units.
6. Distribute the winners' allocation proportionally across those winning units.
7. Apply the published rounding rule.
8. Record any residual amount and its permitted treatment.
9. Reconcile the pool ledger and payment ledger.

**Important unresolved decision:** Does the 70/10/10/10 split apply to gross accepted stakes before refunds, or to the net eligible pool after refunds? The recommended design is to calculate on the eligible pool after valid refunds, so refunded money is not treated as revenue or jackpot funding. This is a recommendation for approval, not an existing decision.

## 9.3 Formula

Let:
- G = eligible gross pool after valid refunds;
- W = winners' allocation rate (currently proposed as 0.70);
- B = business allocation rate (0.10);
- O = operating allocation rate (0.10);
- J = jackpot contribution rate (0.10);
- Sᵢ = a participant's qualifying winning stake;
- Sₜ = total qualifying winning stake across all winning entries.

Then:
- Winners' allocation = G × W
- Business allocation = G × B
- Operating allocation = G × O
- Jackpot contribution = G × J
- Participant payout before rounding = (Sᵢ ÷ Sₜ) × (G × W)

The allocation rates must total 100%. If there are no winning entries, the platform must not silently redistribute the 70% winners' allocation. A no-winner rule must be explicit and separately approved.

## 9.4 Worked example

Assume:
- eligible pool G = ₦1,000,000;
- winners' allocation = 70%;
- total winning stake = ₦200,000;
- Participant A has ₦10,000 winning stake;
- Participant B has ₦30,000 winning stake.

Then:
- winners' allocation = ₦700,000;
- A's share = ₦10,000 / ₦200,000 = 5%;
- A's payout = ₦35,000;
- B's share = ₦30,000 / ₦200,000 = 15%;
- B's payout = ₦105,000.

The remaining 80% of the winning allocation is distributed among all other qualifying winning stakes. This is a share of the winners' allocation, not a fixed return or guaranteed profit.

## 9.5 Example showing why pool estimates change

If G = ₦1,000,000 and total winning stake is ₦100,000, a ₦10,000 winning entry represents 10% of winning stake and receives ₦70,000 before rounding.

If total winning stake instead becomes ₦500,000, the same ₦10,000 entry represents 2% and receives ₦14,000 before rounding.

This is why any pre-close payout display must be labelled **estimated** and must show its calculation timestamp. New entries can change the winning-stake denominator.

## 9.6 Multiple entries and stake units

Recommended rule for consideration:
- Treat every accepted entry as a distinct entry record.
- Aggregate the winning stake only for calculation; do not merge records in a way that removes audit history.
- If one participant submits multiple valid winning entries, each entry contributes its own qualifying stake.
- Enforce clearly published per-user and per-pool limits.
- Do not give users a payout advantage from splitting one stake into many tickets unless the rules expressly intend that outcome.

A “stake unit” must have a precise meaning. If all stake sizes are allowed, proportional stake is simpler than artificial fixed units: a ₦20,000 winning stake represents twice the share of a ₦10,000 winning stake.

## 9.7 Rounding and residuals

The platform should calculate using integer minor currency units (kobo), not floating-point arithmetic. It should:
- retain high precision during calculation;
- round only at the final payout stage;
- publish the rounding convention;
- sum all rounded payouts;
- calculate the residual;
- allocate residuals only under a published rule.

Do not let residuals silently become business revenue. A reasonable option for approval is to retain residuals as a separately tracked pool liability until the rulebook specifies a lawful treatment.

## 9.8 No-winner, all-winner and void scenarios

These cases need separate rules:
- **No winning entries:** the 70% winner allocation needs an explicit treatment; it should not be silently moved to the operator or jackpot.
- **Every entry wins:** the winning allocation is divided pro rata among all qualifying stakes; no guaranteed profit follows.
- **Fixture voided:** refund or remove the affected entry/selection according to a rule published before entry.
- **Whole pool voided:** refund eligible stakes and reverse associated allocation entries.
- **Correction after settlement:** freeze affected payouts where possible, preserve the original settlement event, append a correction event and communicate the reason.

## 9.9 Recommended public pool receipt

Each participant receipt should show:
- entry reference;
- fixture and market;
- prediction;
- accepted stake;
- acceptance timestamp;
- pool close time;
- allocation rule version;
- settlement source and final result;
- winning/losing/void status;
- payout calculation or reason for no payout;
- payout status and transaction reference.

## 9.10 Decisions required before implementation

1. Confirm whether allocation is calculated after refunds.
2. Confirm whether pools are single-fixture or multi-fixture.
3. Decide whether multiple entries per user are permitted.
4. Define per-entry and per-user stake caps.
5. Define no-winner handling.
6. Define void/refund treatment for each market type.
7. Define rounding and residual treatment.
8. Define whether there is any maximum payout.
9. Define settlement correction and dispute windows.

## 9.11 Sources

- Iowa Racing and Gaming Commission, *Authorized Pari-Mutuel Wagers*, standard pool calculation procedure: https://irgc.iowa.gov/media/130/download
