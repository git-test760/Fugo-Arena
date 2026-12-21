# 4. User Experience and Product Requirements

## 4.1 Experience direction

The approved visual direction is premium deep black and metallic/bright gold, with bold typography and a strong football-stadium atmosphere. The interface should feel premium but remain readable, fast and accessible.

Avoid visual clutter, misleading countdowns, fake live indicators and unsupported jackpot claims.

## 4.2 Proposed navigation

- Home
- Matches
- Arena Pools
- My Predictions
- Mega Jackpot
- Wallet
- Leaderboard
- Communities
- Help / Profile

Navigation labels and information architecture remain subject to usability testing.

## 4.3 Homepage

The homepage should prioritise:
- Featured fixtures and upcoming matches.
- Clearly labelled live or demo status.
- Available pools and pool close times.
- Pool totals and transparent allocation summary.
- Mega Jackpot spotlight with confirmed/estimated status clearly distinguished.
- Community challenges and leaderboards.
- Responsible participation and help access.

## 4.4 Match centre

Each match page should provide:
- Team names and badges.
- Competition and kickoff time with timezone.
- Match status and score, if supplied by a verified data source.
- Timeline/statistics only where supported by the data provider.
- Data source/freshness indicator.
- Available markets and pool status.
- Clear market definitions and settlement rules.

Do not fabricate live scores or statistics. Demo fixtures must be visibly marked as demo content.

## 4.5 Prediction and entry flow

Proposed flow:
1. Select a fixture and market.
2. Read the outcome options and market definition.
3. Select a prediction.
4. Select a proposed stake amount.
5. Review entry details, pool allocation and rules.
6. Confirm the entry in demo mode or, in a future approved production environment, through a compliant transaction flow.
7. Receive a unique entry reference and status.

Potential preset stake values under discussion: ₦2,000, ₦5,000, ₦10,000, ₦50,000, ₦100,000 and ₦1,000,000. Final permitted amounts are not decided.

## 4.6 Pool display

Show:
- Total accepted stakes.
- Pool status: open, closing, closed, pending settlement, settled or void.
- Allocation split.
- Aggregate stake by outcome where appropriate.
- Estimated payout per unit, clearly labelled as an estimate.
- Last updated timestamp.
- Rules and settlement source.

Do not show a guaranteed return before settlement.

## 4.7 User dashboard

Potential modules:
- Demo wallet balance and demo transaction history.
- Active entries.
- Settled entries.
- Entry history and receipts.
- Profile and verification status.
- Limits and responsible participation settings.
- Help and dispute requests.

For the prototype, all balances and transactions must be simulated and labelled “Demo”. Do not connect real deposits or withdrawals during this phase.

## 4.8 Communities and leaderboard

Potential features:
- Club/supporter communities.
- Weekly and seasonal leaderboards.
- Prediction accuracy and participation metrics.
- Community challenges.
- Shareable results.

Leaderboard rules should explain the scoring period, tie-breakers and treatment of voided predictions. Avoid exposing personal or financial information.

## 4.9 Accessibility and performance

- Responsive layouts for mobile, tablet and desktop.
- Clear contrast and readable type.
- Large touch targets.
- Low-bandwidth-friendly pages.
- Helpful loading, empty and error states.
- Timezone clarity.
- Accessible labels and keyboard support.
- Avoid reliance on colour alone to communicate status.

## 4.10 Prototype boundary

The first frontend can use static/simulated fixtures, mock pool totals and demo balances. It should not connect to payment providers or enable real-money wagering, deposits, withdrawals or prize transfers.
