# 10. Deep Research — Mega Jackpot Rules and Rollover Design

**Status:** Product research and design recommendations for approval.  
**Scope:** Perfect-prediction challenge and jackpot accounting; regulatory analysis intentionally excluded.

## 10.1 Keep the jackpot separate

The Mega Jackpot should be treated as a distinct pool liability, not ordinary operating cash and not part of the regular winners' allocation once transferred. Every contribution should be traceable from the source pool to the jackpot ledger.

The existing 10% rollover proposal remains unchanged in this research:
- 10% of the defined eligible regular-pool base is contributed to the jackpot.
- Contributions accumulate until a qualifying jackpot outcome occurs, subject to published rules.
- No jackpot amount should be advertised as confirmed unless it is reconciled and funded.

## 10.2 A simple challenge structure

The most understandable starting format is a fixed round:
- A published set of football fixtures.
- One specified prediction market per fixture.
- One prediction selected for every required fixture.
- A clear entry deadline before the first relevant fixture begins.
- A perfect prediction means every valid selection is correct.
- One or more perfect entries qualify for the prize distribution.

The first release should avoid mixing different market types in one challenge until users can clearly understand the rules.

## 10.3 One winner versus multiple winners

Recommended principle for approval: if more than one valid entry achieves a perfect prediction for the same round, eligible winners share the distributable jackpot equally per qualifying entry, unless the rules explicitly define stake-weighted shares.

Why equal split is easier:
- The challenge is based on perfect accuracy, not stake size.
- It avoids the appearance that a larger stake buys a larger share of the same achievement.
- It is easier to explain in a simple example.

However, this is a product decision and must be aligned with entry pricing and user expectations. If multiple entries by one person are allowed, decide whether the person can receive multiple shares. A one-entry-per-account limit per round is easier to communicate and reduces abuse, but may constrain participation.

## 10.4 No perfect prediction

There are three common design paths:
1. **Full rollover:** the distributable jackpot carries to the next round.
2. **Partial rollover:** a defined amount carries forward and the rest is handled under a separate rule.
3. **Scheduled consolation:** a defined secondary prize is paid after a stated number of rounds.

For Fugo Arena, full rollover is the simplest initial concept and matches the user's accumulation idea. It must be paired with a clear maximum rollover balance or review process if operationally necessary; never invent a cap after entries have been accepted.

## 10.5 Postponed, abandoned or void fixtures

The rulebook should decide whether:
- the affected selection is removed and the remaining selections stand;
- the entire jackpot round is postponed;
- the entire round is voided and entries refunded;
- the challenge is recalculated using a pre-defined replacement fixture.

Recommended starting point: do not substitute a new fixture after entry unless the rules explicitly permit it. Define a minimum valid fixture count. If the round falls below that threshold, void the round and apply the published refund/rollover rule.

## 10.6 Jackpot amount display

Display separate values:
- **Confirmed jackpot balance:** reconciled amount currently held for prizes.
- **Pending contributions:** amounts not yet reconciled.
- **This round's contribution:** amount assigned to the current round.
- **Estimated next jackpot:** only if clearly labelled as an estimate and based on disclosed assumptions.

A live animated counter must not imply that funds have been received when they are only projected.

## 10.7 Jackpot ledger

Each ledger event should include:
- unique event ID;
- source regular pool ID;
- contribution percentage and calculation base;
- contribution amount;
- posting timestamp;
- reversal/correction reference if applicable;
- jackpot round ID;
- payout event and winner references;
- opening and closing balances;
- approver and reconciliation status.

The displayed jackpot must reconcile to the ledger and safeguarded funds. Do not allow a staff member to edit the displayed balance directly.

## 10.8 Example

Suppose eligible regular pools contribute ₦100,000 to the jackpot during a defined period. If the previous confirmed jackpot balance was ₦900,000 and the new contribution is fully reconciled, the confirmed balance becomes ₦1,000,000.

If two valid entries achieve the perfect prediction and the rule is equal sharing, each receives ₦500,000 before any separately disclosed lawful deductions. This is an arithmetic illustration, not a promise of a particular jackpot size.

## 10.9 Avoid misleading jackpot design

- Never call a projected balance “won” or “guaranteed”.
- Show how the jackpot is funded.
- Show the number of selections and the actual challenge rules before entry.
- Do not hide the difficulty of a perfect-prediction challenge.
- Do not reset or reduce a jackpot without a pre-existing rule.
- Publish past rounds, outcomes and rollover movements.
- Explain unclaimed prizes and deadlines before participation.

## 10.10 Decisions required

1. Number of fixtures per round.
2. Which leagues and competitions qualify.
3. One market type or mixed markets.
4. Entry price and entry limits.
5. One entry per account or multiple entries.
6. Equal or stake-weighted sharing if multiple winners.
7. Full rollover and any rollover cap.
8. Void-round and postponed-match treatment.
9. Prize claim period and unclaimed prize handling.
10. Whether a separate consolation prize exists.

## 10.11 Sources and evidence note

The jackpot rules in this document are product-design proposals rather than copied rules from a particular operator. The Iowa Racing and Gaming Commission's pari-mutuel calculation procedure is useful as a reference for transparent pool accounting, but it is not a direct rulebook for a football perfect-prediction jackpot: https://irgc.iowa.gov/media/130/download
