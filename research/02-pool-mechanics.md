# 2. Regular Pool Mechanics and Payout Model

## 2.1 Proposed model

The current concept is a pooled, pari-mutuel-style model: accepted stakes on a defined market form a pool, and eligible winning participants share the designated winner allocation according to their qualifying stake units.

This is materially different from displaying a fixed bookmaker price. Final legal classification and permitted structure must be confirmed with the relevant regulator and qualified counsel before launch.

## 2.2 Proposed allocation

The current working allocation is:

| Allocation | Share | Purpose |
|---|---:|---|
| Regular winners | 70% | Distributed among eligible winning stakes |
| Fugo Arena business revenue | 10% | Business revenue allocation |
| Operating expenses | 10% | Operations and platform costs |
| Mega Jackpot rollover | 10% | Transfer to a separately tracked jackpot pool |
| **Total** | **100%** | |

These percentages are a proposal and must not be silently changed. They are not yet a validated financial forecast.

Important distinction: the 10% business revenue allocation is not automatically net profit. Taxes, payment charges, supplier costs, refunds, compliance expenses and other liabilities may affect actual profitability. The 10% operating allocation may also prove insufficient.

## 2.3 Illustrative calculation

If total accepted stakes in a pool are ₦1,000,000:

- Regular winners allocation (70%): ₦700,000
- Fugo Arena business revenue allocation (10%): ₦100,000
- Operating allocation (10%): ₦100,000
- Mega Jackpot rollover allocation (10%): ₦100,000

The example is arithmetic only. It is not a forecast or a promise that every pool will reach this size.

## 2.4 Winner distribution

The proposed principle is proportional distribution among eligible winning stake units.

Illustration:
- Winner allocation: ₦700,000.
- Total qualifying winning stake units: 70 units.
- Illustrative value per unit: ₦10,000.
- A participant holding 2 qualifying units would receive ₦20,000 before any separately disclosed lawful deductions or adjustments.

The actual formula must define stake units, rounding, minimum payout, maximum payout if any, treatment of voided markets and residual balances.

## 2.5 Fewer winners and more winners

If fewer participants correctly predict the outcome, the winning allocation is shared among fewer qualifying units and the amount per unit may be higher. If more participants win, the amount per unit may be lower.

This is a natural consequence of the pool model. Fugo Arena must not manipulate market availability, results, settlement or participant access to create fewer winners.

## 2.6 Market and ticket design — proposals

Potential football markets for research:
- Match result (home/draw/away).
- Total goals (over/under a clearly stated line).
- Both teams to score.
- Multi-match prediction combinations, where legally permitted.

Each market needs an unambiguous definition, data source, cutoff time, suspension rules, postponement/abandonment rules and settlement examples.

## 2.7 Pool lifecycle

1. A pool is published with its fixture/market, rules, close time and minimum/maximum participation limits.
2. Eligible participants submit a prediction and stake.
3. The platform confirms acceptance and issues a unique entry/ticket record.
4. The pool closes at the stated time; late entries are rejected.
5. Match outcome is verified against the designated official data source.
6. The market is settled according to published rules.
7. The winner allocation is calculated and distributed to eligible winning units.
8. The platform records a settlement ledger and makes a clear history available to participants.

## 2.8 Required safeguards

- Display total accepted stakes and pool status.
- Show the allocation percentages before entry.
- Show estimated payouts as estimates until the pool closes and settlement is complete.
- Never label an estimate as guaranteed.
- Maintain immutable or auditable records of entries, changes, settlement and payouts.
- Define void/refund cases before accepting participation.
- Reconcile the pool ledger against payment records.
- Publish how rounding differences and unclaimed balances are handled.

## 2.9 Open design questions

- Is each fixture a separate pool, or can multiple fixtures be combined?
- Can users enter more than once in the same pool?
- Are there stake caps per user, market or pool?
- What happens if a match is postponed, abandoned, cancelled or has a disputed result?
- Are all 10% allocations calculated on gross accepted stakes, or on another clearly defined base?
- How are payment processing fees, taxes and refunds treated?
- Can users cash out before settlement? Current concept does not assume cash-out.
- What is the lawful and operational treatment of unclaimed winnings?

All questions require resolution before a real-money product is specified.
