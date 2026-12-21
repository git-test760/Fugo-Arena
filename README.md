# Fugo Arena

Fugo Arena is a football prediction and community-pool product concept with an immersive, Death Race-inspired live competition experience.

## Current build

The first frontend slice is a responsive Vite + React prototype featuring:
- Premium black-and-gold visual system.
- Arena homepage and interactive navigation states.
- Featured competition and fixture cards.
- Demo Live Arena match panel and grouped prediction outcomes.
- Participant pool allocation transparency.
- Separate spectator counter and spectator payment treatment.
- Spectator access policy modal: two free visits, third free visit after card verification, then deliberate pay-to-watch from the fourth visit.
- Responsive mobile navigation.

## Prototype boundaries

- All fixtures, scores, match events, spectator counts, pool values and jackpot figures are illustrative demo data.
- No real user accounts, card verification, payment processing, real-money stakes, deposits, withdrawals or payouts are connected.
- No live football video or licensed live sports-data feed is connected.
- Prediction progress bars are illustrative only and must not be interpreted as probabilities or actual live standings.
- Spectator payments are conceptually separate from participant pools.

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
- `develop`: frontend prototype and implementation.
- `main`: stable baseline; no implementation has been merged here.
