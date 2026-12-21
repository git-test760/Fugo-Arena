# 5. Operations, Integrity and Risk Controls

## 5.1 Operating principle

Fugo Arena's credibility depends on accurate records, clear rules and independently checkable settlement. Operational design must be completed before real-money launch.

## 5.2 Match data and settlement

A production service needs a contracted, reliable football-data provider with rights appropriate to the intended use. The supplier review should cover:
- Competition and fixture coverage.
- Live and final score latency.
- Market-relevant event definitions.
- Corrections and data disputes.
- Service availability and support.
- Usage/display rights.
- API limits, pricing and termination terms.

Define a primary settlement source and a documented fallback. Do not silently change the source after a disputed result.

## 5.3 Entry and ledger records

Each entry should record:
- Unique entry ID.
- User/account reference.
- Pool and market IDs.
- Prediction.
- Stake amount and currency.
- Acceptance timestamp.
- Pool close timestamp.
- Entry status.
- Payment/transaction reference in production.
- Settlement outcome and calculation version.

Keep an auditable event history. Administrative corrections should record who made the change, why, when and under whose approval.

## 5.4 Financial reconciliation

Separate records should track:
- Accepted stakes.
- Refunds and reversals.
- Winner allocation liabilities.
- Business revenue allocation.
- Operating allocation.
- Mega Jackpot contributions and liabilities.
- Settled payouts.
- Unclaimed balances.

Daily reconciliation and exception reporting should be considered for production. Access to payment and payout controls should be role-based and separated from ordinary support permissions.

## 5.5 Fraud and abuse controls

Potential control areas:
- Identity and age verification.
- Duplicate and linked-account detection.
- Payment fraud and chargeback monitoring.
- Account takeover protection.
- Suspicious transaction monitoring.
- Device/session risk signals, subject to privacy law.
- Collusion and multi-account abuse.
- Staff access monitoring.
- Rate limits and bot protection.

A risk signal should trigger review, not an unexplained automatic confiscation. Users need a fair appeal and dispute process.

## 5.6 User protection

A real-money service should consider:
- Age restrictions and identity checks.
- Deposit, stake and loss limits where required.
- Time-outs and self-exclusion.
- Clear risk warnings.
- No credit or borrowing-based participation.
- Accessible support and complaints handling.
- Marketing exclusions for minors and vulnerable audiences.
- Clear rules for account closure and remaining balances.

Exact obligations must be confirmed with the regulator and counsel.

## 5.7 Operational roles

A future operating model should separate:
- Customer support.
- KYC/verification.
- Risk and fraud review.
- Pool operations.
- Settlement review.
- Finance and reconciliation.
- Engineering/production access.
- Compliance and audit.

No single individual should be able to create an entry, alter a settled outcome and approve a payout without independent controls.

## 5.8 Incident handling

Document procedures for:
- Data provider outage or correction.
- Payment provider outage.
- Incorrect settlement.
- Suspected account compromise.
- Security incident or data breach.
- Pool closure failure.
- Delayed or failed payout.
- Regulatory inquiry.

Communicate material incidents clearly, preserve evidence and apply the published rules consistently.
