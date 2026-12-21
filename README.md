# Fugo Arena

Fugo Arena is a football prediction and community-pool product concept with an immersive live competition experience.

## Current build — V2 frontend

The `develop` branch contains a responsive Vite + React 19 frontend prototype with:

- Cinematic, black-and-gold Live Arena experience.
- Fixture selector with match score, status and event-feed presentation.
- Prediction leaderboard with leading, chasing and eliminated filters.
- Prediction-race visualisation, clearly labelled as illustrative.
- Arena Home with featured fixtures and Mega Jackpot entry point.
- Arena Pools page explaining the proposed 70 / 10 / 10 / 10 allocation.
- Separate spectator and participant money flows.
- Mega Jackpot concept page with open rule decisions.
- My Predictions page with sample ticket history.
- Communities page with local-only search and follow interactions.
- Spectator access modal: first two visits free; third visit free after card verification; fourth visit onward requires a deliberate pay-to-watch choice.
- Responsive navigation and layouts.

## Prototype boundaries

- All fixtures, scores, match events, spectator counts, participants, pool values and ticket records are simulated.
- No real user accounts, identity verification, card verification, payment processing, real-money stakes, deposits, withdrawals, wallets or payouts are connected.
- No live football video or licensed live sports-data feed is connected.
- Prediction-race bars are illustrative and are not odds, probabilities or actual live standings.
- Spectator payments remain separate from participant stakes and pools.
- The 70 / 10 / 10 / 10 pool split is a working proposal, not a final approved financial rule.
- Mega Jackpot eligibility, qualifying ticket rules, no-winner treatment, rollover, claims and expiry remain to be finalised.

## Run locally

```bash
npm install
npm run dev
```

Build check:

```bash
npm run build
```

## Branches

- `research-foundation`: product research and decisions.
- `develop`: frontend prototype and V2 implementation.
- `main`: stable baseline; no implementation has been merged here.

